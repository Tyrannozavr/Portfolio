import { budgetOptions, urgencyOptions } from '#shared/formOptions'
import { checkRateLimit } from '../utils/rateLimit'
import { sendLeadEmail } from '../utils/email'
import { sendTelegramMessage } from '../utils/telegram'

interface LeadBody {
  name?: string
  contact?: string
  email?: string
  message?: string
  budget?: string
  urgency?: string
  website?: string
}

function clean(value: unknown, max = 500) {
  return String(value ?? '')
    .trim()
    .slice(0, max)
}

function labelFrom(options: readonly { value: string; label: string }[], value: string) {
  return options.find((item) => item.value === value)?.label || value
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const ip =
    getRequestHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim() ||
    getRequestIP(event, { xForwardedFor: true }) ||
    'unknown'

  const limit = checkRateLimit(
    `lead:${ip}`,
    Number(config.leadRateLimitWindowMs) || 60_000,
    Number(config.leadRateLimitMax) || 5,
  )

  if (!limit.allowed) {
    throw createError({
      statusCode: 429,
      statusMessage: `Слишком много заявок. Попробуйте через ${limit.retryAfterSec} сек.`,
    })
  }

  const body = await readBody<LeadBody>(event)

  // Honeypot: bots fill hidden field
  if (body.website) {
    return { ok: true }
  }

  const name = clean(body.name, 80)
  const contact = clean(body.contact, 120)
  const email = clean(body.email, 120)
  const message = clean(body.message, 4000)
  const budget = clean(body.budget, 40)
  const urgency = clean(body.urgency, 40)

  if (!name || !contact || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Заполните имя, контакт и описание задачи.',
    })
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Проверьте формат email.',
    })
  }

  const budgetLabel = labelFrom(budgetOptions, budget)
  const urgencyLabel = labelFrom(urgencyOptions, urgency)

  const text = [
    'Новая заявка с сайта',
    '',
    `Имя: ${name}`,
    `Контакт: ${contact}`,
    `Email: ${email || '—'}`,
    `Бюджет: ${budgetLabel}`,
    `Срочность: ${urgencyLabel}`,
    '',
    'Задача:',
    message,
  ].join('\n')

  const results = await Promise.allSettled([
    sendTelegramMessage(text),
    sendLeadEmail(`Заявка с сайта: ${name}`, text),
  ])

  const telegramResult = results[0]
  const emailResult = results[1]

  const telegramOk =
    telegramResult.status === 'fulfilled' && telegramResult.value.sent === true
  const emailOk = emailResult.status === 'fulfilled' && emailResult.value.sent === true

  const telegramConfigured =
    Boolean(config.telegramBotToken) && Boolean(config.telegramChatId)
  const emailConfigured = Boolean(config.smtpHost) && Boolean(config.mailTo)

  if (!telegramConfigured && !emailConfigured) {
    console.warn('[lead]', text)
    return {
      ok: true,
      delivered: false,
      warning: 'notifications_not_configured',
    }
  }

  if ((telegramConfigured && !telegramOk) && (emailConfigured && !emailOk)) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Не удалось доставить заявку. Напишите напрямую в Telegram.',
    })
  }

  return {
    ok: true,
    delivered: telegramOk || emailOk,
  }
})

import nodemailer from 'nodemailer'

export async function sendLeadEmail(subject: string, text: string) {
  const config = useRuntimeConfig()
  const { smtpHost, smtpPort, smtpUser, smtpPass, mailFrom, mailTo } = config

  if (!smtpHost || !mailFrom || !mailTo) {
    return { sent: false, reason: 'email_not_configured' as const }
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number(smtpPort) || 587,
    secure: Number(smtpPort) === 465,
    auth: smtpUser ? { user: smtpUser, pass: smtpPass } : undefined,
  })

  await transporter.sendMail({
    from: mailFrom,
    to: mailTo,
    subject,
    text,
  })

  return { sent: true as const }
}

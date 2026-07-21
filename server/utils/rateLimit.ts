const rateMap = new Map<string, { count: number; resetAt: number }>()

export function checkRateLimit(
  key: string,
  windowMs: number,
  max: number,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now()
  const current = rateMap.get(key)

  if (!current || now > current.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, retryAfterSec: 0 }
  }

  if (current.count >= max) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((current.resetAt - now) / 1000),
    }
  }

  current.count += 1
  rateMap.set(key, current)
  return { allowed: true, retryAfterSec: 0 }
}

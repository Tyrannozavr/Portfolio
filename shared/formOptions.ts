export const budgetOptions = [
  { value: 'under_20', label: 'до 20 тыс.' },
  { value: '20_50', label: '20–50 тыс.' },
  { value: '50_150', label: '50–150 тыс.' },
  { value: 'from_150', label: 'от 150 тыс.' },
  { value: 'unknown', label: 'пока не знаю' },
] as const

export const urgencyOptions = [
  { value: 'not_urgent', label: 'не срочно' },
  { value: 'week', label: 'неделя' },
  { value: 'urgent', label: 'срочно' },
] as const

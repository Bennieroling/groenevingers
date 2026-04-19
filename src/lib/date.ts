export function toLocalDateInputValue(date = new Date()) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, "0")
  const day = `${date.getDate()}`.padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function daysSince(dateString: string, now = new Date()) {
  const start = new Date(`${dateString}T00:00:00`)
  const end = new Date(`${toLocalDateInputValue(now)}T00:00:00`)
  const diff = end.getTime() - start.getTime()

  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
}

export function formatDate(dateString: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateString}T00:00:00`))
}

export function formatDayRange(dayStart: number, dayEnd: number | null, locale: string) {
  const label = locale === "es" ? "Dia" : "Day"

  if (dayEnd === null || dayStart === dayEnd) {
    return `${label} ${dayStart}`
  }

  return `${label} ${dayStart}-${dayEnd}`
}

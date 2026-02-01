import { format, startOfWeek, endOfWeek, eachDayOfInterval, addWeeks, subWeeks, startOfMonth, endOfMonth, eachDayOfInterval as eachDay } from 'date-fns'

export function getWeekDates(date: Date = new Date()): Date[] {
  const start = startOfWeek(date, { weekStartsOn: 0 }) // Sunday
  const end = endOfWeek(date, { weekStartsOn: 0 })
  return eachDayOfInterval({ start, end })
}

export function getMonthDates(date: Date = new Date()): Date[] {
  const start = startOfMonth(date)
  const end = endOfMonth(date)
  return eachDayOfInterval({ start, end })
}

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function formatDisplayDate(date: Date): string {
  return format(date, 'dd.MM.yyyy')
}

export function formatDayName(date: Date): string {
  return format(date, 'EEEE')
}

export function formatShortDayName(date: Date): string {
  return format(date, 'EEE')
}

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy')
}

export function getNextWeek(date: Date): Date {
  return addWeeks(date, 1)
}

export function getPreviousWeek(date: Date): Date {
  return subWeeks(date, 1)
}

export function isToday(date: Date): boolean {
  const today = new Date()
  return formatDate(date) === formatDate(today)
}

export function getWeekStartDate(date: Date): Date {
  return startOfWeek(date, { weekStartsOn: 0 })
}

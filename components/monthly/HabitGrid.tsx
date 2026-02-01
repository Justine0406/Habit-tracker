'use client'

import type { Habit } from '@/types/database'
import { cn } from '@/lib/utils'

interface HabitGridProps {
  habits: Habit[]
  monthDates: Date[]
  isCompleted: (habitId: string, date: string) => boolean
  onToggle: (habitId: string, date: string, completed: boolean) => void
}

export function HabitGrid({ habits, monthDates, isCompleted, onToggle }: HabitGridProps) {
  const formatDateStr = (date: Date) => date.toISOString().split('T')[0]

  // Calculate daily progress
  const getDayProgress = (date: Date) => {
    const dateStr = formatDateStr(date)
    const completed = habits.filter(h => isCompleted(h.id, dateStr)).length
    return habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="sticky left-0 bg-primary-green text-white text-xs font-medium py-3 px-4 text-left min-w-[150px]">
                My Habits
              </th>
              {monthDates.map((date) => (
                <th
                  key={formatDateStr(date)}
                  className="bg-gray-100 text-gray-600 text-xs font-medium py-2 px-1 text-center min-w-[32px]"
                >
                  {date.getDate()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <tr key={habit.id} className="border-t border-gray-100">
                <td className="sticky left-0 bg-white text-xs py-2 px-4 text-gray-700 truncate max-w-[150px]">
                  {habit.name}
                </td>
                {monthDates.map((date) => {
                  const dateStr = formatDateStr(date)
                  const completed = isCompleted(habit.id, dateStr)
                  return (
                    <td key={dateStr} className="text-center py-1 px-1">
                      <input
                        type="checkbox"
                        checked={completed}
                        onChange={(e) => onToggle(habit.id, dateStr, e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-primary-green focus:ring-primary-green cursor-pointer"
                      />
                    </td>
                  )
                })}
              </tr>
            ))}

            {/* Progress Row */}
            <tr className="border-t-2 border-gray-200 bg-gray-50">
              <td className="sticky left-0 bg-gray-50 text-xs py-2 px-4 font-medium text-gray-600">
                Progress
              </td>
              {monthDates.map((date) => {
                const progress = getDayProgress(date)
                return (
                  <td
                    key={formatDateStr(date)}
                    className={cn(
                      "text-center py-2 px-1 text-xs font-medium",
                      progress >= 80 ? "text-dark-green" :
                      progress >= 50 ? "text-primary-green" :
                      progress > 0 ? "text-yellow-600" : "text-gray-400"
                    )}
                  >
                    {progress}%
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {habits.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          No habits yet. Add some in Settings!
        </div>
      )}
    </div>
  )
}

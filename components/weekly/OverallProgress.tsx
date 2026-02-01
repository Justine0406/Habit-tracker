'use client'

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'
import { DonutChart } from './DonutChart'
import type { Habit } from '@/types/database'
import { formatShortDayName } from '@/lib/utils/dates'

interface OverallProgressProps {
  weekDates: Date[]
  habits: Habit[]
  isCompleted: (habitId: string, date: string) => boolean
}

export function OverallProgress({ weekDates, habits, isCompleted }: OverallProgressProps) {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  // Calculate completions per day
  const barData = weekDates.map((date, index) => {
    const dateStr = date.toISOString().split('T')[0]
    const completed = habits.filter(h => isCompleted(h.id, dateStr)).length
    return {
      name: dayNames[index],
      completed,
      total: habits.length,
    }
  })

  // Calculate total for the week
  const totalPossible = habits.length * 7
  const totalCompleted = barData.reduce((sum, day) => sum + day.completed, 0)
  const weekPercentage = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      <div className="bg-primary-green text-white font-bold py-2 px-4 text-sm">
        Overall Progress
      </div>
      <div className="p-4 flex items-center gap-6">
        {/* Bar Chart */}
        <div className="w-64 h-36">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[0, habits.length || 10]}
              />
              <Bar dataKey="completed" radius={[4, 4, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.completed > 0 ? '#4CAF50' : '#C8E6C9'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Donut */}
        <div className="flex flex-col items-center">
          <DonutChart percentage={weekPercentage} size={90} />
          <div className="text-xs text-gray-500 mt-2">
            {totalCompleted} / {totalPossible} Completed
          </div>
        </div>
      </div>
    </div>
  )
}

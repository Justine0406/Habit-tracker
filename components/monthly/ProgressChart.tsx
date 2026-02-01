'use client'

import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import type { Habit } from '@/types/database'

interface ProgressChartProps {
  habits: Habit[]
  monthDates: Date[]
  isCompleted: (habitId: string, date: string) => boolean
}

export function ProgressChart({ habits, monthDates, isCompleted }: ProgressChartProps) {
  const formatDateStr = (date: Date) => date.toISOString().split('T')[0]

  const data = monthDates.map((date) => {
    const dateStr = formatDateStr(date)
    const completed = habits.filter(h => isCompleted(h.id, dateStr)).length
    const percentage = habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0

    return {
      day: date.getDate(),
      progress: percentage,
    }
  })

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      <div className="bg-primary-green text-white font-bold py-3 px-4 text-sm">
        Progress Trend
      </div>
      <div className="p-4">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4CAF50" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                formatter={(value: number) => [`${value}%`, 'Progress']}
                labelFormatter={(label) => `Day ${label}`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="progress"
                stroke="#4CAF50"
                strokeWidth={2}
                fill="url(#progressGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

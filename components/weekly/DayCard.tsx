'use client'

import { DonutChart } from './DonutChart'
import { TasksList } from './TasksList'
import type { Habit, Task } from '@/types/database'
import { formatDisplayDate, formatDayName, isToday } from '@/lib/utils/dates'
import { cn } from '@/lib/utils'

interface DayCardProps {
  date: Date
  dateStr: string
  habits: Habit[]
  tasks: Task[]
  isCompleted: (habitId: string, date: string) => boolean
  onToggleHabit: (habitId: string, date: string, completed: boolean) => void
  onToggleTask: (id: string) => void
  onAddTask: (date: string, name: string) => void
  onDeleteTask: (id: string) => void
}

export function DayCard({
  date,
  dateStr,
  habits,
  tasks,
  isCompleted,
  onToggleHabit,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}: DayCardProps) {
  const completedCount = habits.filter(h => isCompleted(h.id, dateStr)).length
  const percentage = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0
  const today = isToday(date)

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 w-44 flex-shrink-0 overflow-hidden">
      {/* Header */}
      <div className={cn(
        "text-white text-center py-3 px-2",
        today ? "bg-dark-green" : "bg-primary-green"
      )}>
        <div className="font-bold text-sm">{formatDayName(date)}</div>
        <div className="text-xs opacity-90">{formatDisplayDate(date)}</div>
      </div>

      {/* Donut Chart */}
      <div className="flex justify-center py-4">
        <DonutChart percentage={percentage} size={80} />
      </div>

      {/* Habit Checkboxes Grid */}
      <div className="px-3 pb-3">
        <div className="grid grid-cols-5 gap-1">
          {habits.map((habit) => (
            <div key={habit.id} className="flex justify-center">
              <input
                type="checkbox"
                checked={isCompleted(habit.id, dateStr)}
                onChange={(e) => onToggleHabit(habit.id, dateStr, e.target.checked)}
                title={habit.name}
                className="w-5 h-5 rounded border-gray-300 text-primary-green focus:ring-primary-green cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tasks Section */}
      <div className="border-t border-gray-200">
        <div className="bg-primary-green text-white text-xs font-medium py-2 px-3">
          Tasks
        </div>
        <div className="p-3 min-h-[120px]">
          <TasksList
            tasks={tasks}
            onToggle={onToggleTask}
            onAdd={(name) => onAddTask(dateStr, name)}
            onDelete={onDeleteTask}
          />
        </div>
      </div>
    </div>
  )
}

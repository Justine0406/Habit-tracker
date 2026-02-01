'use client'

import type { Habit } from '@/types/database'

interface HabitsSidebarProps {
  habits: Habit[]
}

export function HabitsSidebar({ habits }: HabitsSidebarProps) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 w-36 flex-shrink-0 overflow-hidden">
      <div className="bg-primary-green text-white font-bold py-3 px-3 text-sm">
        Habits
      </div>
      <div className="py-2">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="px-3 py-1.5 text-xs text-gray-700 truncate"
            title={habit.name}
          >
            {habit.name}
          </div>
        ))}
        {habits.length === 0 && (
          <div className="px-3 py-4 text-xs text-gray-400 text-center">
            No habits yet.
            <br />
            Add some in Settings!
          </div>
        )}
      </div>
    </div>
  )
}

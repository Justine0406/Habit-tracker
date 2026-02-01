'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HabitGrid } from './HabitGrid'
import { ProgressChart } from './ProgressChart'
import { useHabits, useHabitCompletions } from '@/lib/hooks/useHabits'
import { getMonthDates, formatMonthYear, formatDate } from '@/lib/utils/dates'
import { addMonths, subMonths, startOfMonth, endOfMonth } from 'date-fns'

export function MonthlyTracker() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const monthDates = getMonthDates(currentDate)

  const startDateStr = formatDate(startOfMonth(currentDate))
  const endDateStr = formatDate(endOfMonth(currentDate))

  const { habits, loading: habitsLoading } = useHabits()
  const { isCompleted, toggleCompletion, loading: completionsLoading } = useHabitCompletions(startDateStr, endDateStr)

  const handlePreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1))
  }

  // Calculate stats
  const totalPossible = habits.length * monthDates.length
  const totalCompleted = monthDates.reduce((sum, date) => {
    const dateStr = formatDate(date)
    return sum + habits.filter(h => isCompleted(h.id, dateStr)).length
  }, 0)
  const overallProgress = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0

  const loading = habitsLoading || completionsLoading

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-green"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-bg-green rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-dark-green">Monthly Overview</h1>
            <p className="text-sm text-primary-green mt-1">
              Track your progress over the entire month
            </p>
          </div>

          {/* Month Navigation */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePreviousMonth}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-dark-green" />
            </button>

            <div className="bg-primary-green text-white px-6 py-2 rounded-lg text-center min-w-[160px]">
              <div className="font-bold">{formatMonthYear(currentDate)}</div>
            </div>

            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-dark-green" />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-dark-green">{habits.length}</div>
              <div className="text-xs text-gray-500">Habits</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-dark-green">{totalCompleted}</div>
              <div className="text-xs text-gray-500">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-green">{overallProgress}%</div>
              <div className="text-xs text-gray-500">Progress</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <ProgressChart
        habits={habits}
        monthDates={monthDates}
        isCompleted={isCompleted}
      />

      {/* Habit Grid */}
      <HabitGrid
        habits={habits}
        monthDates={monthDates}
        isCompleted={isCompleted}
        onToggle={toggleCompletion}
      />
    </div>
  )
}

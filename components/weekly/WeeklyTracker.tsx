'use client'

import { useState } from 'react'
import { DayCard } from './DayCard'
import { HabitsSidebar } from './HabitsSidebar'
import { OverallProgress } from './OverallProgress'
import { WeekNavigation } from './WeekNavigation'
import { useHabits, useHabitCompletions } from '@/lib/hooks/useHabits'
import { useTasks } from '@/lib/hooks/useTasks'
import { getWeekDates, getNextWeek, getPreviousWeek, getWeekStartDate, formatDate } from '@/lib/utils/dates'

export function WeeklyTracker() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const weekStart = getWeekStartDate(currentDate)
  const weekDates = getWeekDates(currentDate)

  const startDateStr = formatDate(weekDates[0])
  const endDateStr = formatDate(weekDates[6])

  const { habits, loading: habitsLoading } = useHabits()
  const { isCompleted, toggleCompletion, loading: completionsLoading } = useHabitCompletions(startDateStr, endDateStr)
  const { getTasksForDate, toggleTask, addTask, deleteTask, loading: tasksLoading } = useTasks(startDateStr, endDateStr)

  const handlePreviousWeek = () => {
    setCurrentDate(getPreviousWeek(currentDate))
  }

  const handleNextWeek = () => {
    setCurrentDate(getNextWeek(currentDate))
  }

  const loading = habitsLoading || completionsLoading || tasksLoading

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-green"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-bg-green rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          {/* Title */}
          <div>
            <h1 className="text-3xl font-bold text-dark-green">
              Tiny Changes,
            </h1>
            <h2 className="text-3xl font-bold text-dark-green">
              Remarkable Results
            </h2>
            <p className="text-sm text-primary-green mt-1">
              Track your habits, transform your life
            </p>
          </div>

          {/* Week Navigation */}
          <WeekNavigation
            weekStart={weekStart}
            onPrevious={handlePreviousWeek}
            onNext={handleNextWeek}
          />

          {/* Overall Progress */}
          <OverallProgress
            weekDates={weekDates}
            habits={habits}
            isCompleted={isCompleted}
          />
        </div>
      </div>

      {/* Day Cards Section */}
      <div className="flex gap-3 overflow-x-auto pb-4">
        <HabitsSidebar habits={habits} />

        {weekDates.map((date) => {
          const dateStr = formatDate(date)
          return (
            <DayCard
              key={dateStr}
              date={date}
              dateStr={dateStr}
              habits={habits}
              tasks={getTasksForDate(dateStr)}
              isCompleted={isCompleted}
              onToggleHabit={toggleCompletion}
              onToggleTask={toggleTask}
              onAddTask={addTask}
              onDeleteTask={deleteTask}
            />
          )
        })}
      </div>
    </div>
  )
}

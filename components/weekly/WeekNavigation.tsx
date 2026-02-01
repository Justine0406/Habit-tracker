'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatDisplayDate } from '@/lib/utils/dates'

interface WeekNavigationProps {
  weekStart: Date
  onPrevious: () => void
  onNext: () => void
}

export function WeekNavigation({ weekStart, onPrevious, onNext }: WeekNavigationProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onPrevious}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <ChevronLeft className="w-5 h-5 text-dark-green" />
      </button>

      <div className="bg-primary-green text-white px-4 py-2 rounded-lg text-center min-w-[140px]">
        <div className="text-xs opacity-90">Start of the week</div>
        <div className="font-bold text-sm">{formatDisplayDate(weekStart)}</div>
      </div>

      <button
        onClick={onNext}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <ChevronRight className="w-5 h-5 text-dark-green" />
      </button>
    </div>
  )
}

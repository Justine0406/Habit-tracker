'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Habit, HabitCompletion } from '@/types/database'

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchHabits = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('habits')
        .select('*')
        .order('sort_order', { ascending: true })

      if (error) throw error
      setHabits(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch habits')
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchHabits()
  }, [fetchHabits])

  const addHabit = async (name: string) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const maxOrder = habits.length > 0 ? Math.max(...habits.map(h => h.sort_order)) + 1 : 0

    const { data, error } = await supabase
      .from('habits')
      .insert({ user_id: user.id, name, sort_order: maxOrder })
      .select()
      .single()

    if (error) {
      setError(error.message)
      return null
    }

    setHabits([...habits, data])
    return data
  }

  const updateHabit = async (id: string, updates: Partial<Habit>) => {
    const { error } = await supabase
      .from('habits')
      .update(updates)
      .eq('id', id)

    if (error) {
      setError(error.message)
      return false
    }

    setHabits(habits.map(h => h.id === id ? { ...h, ...updates } : h))
    return true
  }

  const deleteHabit = async (id: string) => {
    const { error } = await supabase
      .from('habits')
      .delete()
      .eq('id', id)

    if (error) {
      setError(error.message)
      return false
    }

    setHabits(habits.filter(h => h.id !== id))
    return true
  }

  const reorderHabits = async (reorderedHabits: Habit[]) => {
    const updates = reorderedHabits.map((habit, index) => ({
      id: habit.id,
      sort_order: index,
    }))

    for (const update of updates) {
      await supabase
        .from('habits')
        .update({ sort_order: update.sort_order })
        .eq('id', update.id)
    }

    setHabits(reorderedHabits.map((h, i) => ({ ...h, sort_order: i })))
  }

  return {
    habits,
    loading,
    error,
    addHabit,
    updateHabit,
    deleteHabit,
    reorderHabits,
    refetch: fetchHabits,
  }
}

export function useHabitCompletions(startDate: string, endDate: string) {
  const [completions, setCompletions] = useState<HabitCompletion[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchCompletions = useCallback(async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('habit_completions')
        .select('*')
        .gte('date', startDate)
        .lte('date', endDate)

      if (error) throw error
      setCompletions(data || [])
    } catch (err) {
      console.error('Failed to fetch completions:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, startDate, endDate])

  useEffect(() => {
    fetchCompletions()
  }, [fetchCompletions])

  const toggleCompletion = async (habitId: string, date: string, completed: boolean) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const existing = completions.find(c => c.habit_id === habitId && c.date === date)

    if (existing) {
      const { error } = await supabase
        .from('habit_completions')
        .update({ completed })
        .eq('id', existing.id)

      if (!error) {
        setCompletions(completions.map(c =>
          c.id === existing.id ? { ...c, completed } : c
        ))
      }
    } else {
      const { data, error } = await supabase
        .from('habit_completions')
        .insert({ habit_id: habitId, user_id: user.id, date, completed })
        .select()
        .single()

      if (!error && data) {
        setCompletions([...completions, data])
      }
    }
  }

  const isCompleted = (habitId: string, date: string): boolean => {
    const completion = completions.find(c => c.habit_id === habitId && c.date === date)
    return completion?.completed ?? false
  }

  return {
    completions,
    loading,
    toggleCompletion,
    isCompleted,
    refetch: fetchCompletions,
  }
}

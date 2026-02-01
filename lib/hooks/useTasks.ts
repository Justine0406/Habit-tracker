'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Task } from '@/types/database'

export function useTasks(startDate: string, endDate: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .gte('date', startDate)
        .lte('date', endDate)
        .order('sort_order', { ascending: true })

      if (error) throw error
      setTasks(data || [])
    } catch (err) {
      console.error('Failed to fetch tasks:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, startDate, endDate])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const addTask = async (date: string, name: string) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const dateTasks = tasks.filter(t => t.date === date)
    const maxOrder = dateTasks.length > 0 ? Math.max(...dateTasks.map(t => t.sort_order)) + 1 : 0

    const { data, error } = await supabase
      .from('tasks')
      .insert({ user_id: user.id, date, name, sort_order: maxOrder })
      .select()
      .single()

    if (error) {
      console.error('Failed to add task:', error)
      return null
    }

    setTasks([...tasks, data])
    return data
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    const { error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)

    if (error) {
      console.error('Failed to update task:', error)
      return false
    }

    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t))
    return true
  }

  const toggleTask = async (id: string) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return false

    return updateTask(id, { completed: !task.completed })
  }

  const deleteTask = async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Failed to delete task:', error)
      return false
    }

    setTasks(tasks.filter(t => t.id !== id))
    return true
  }

  const getTasksForDate = (date: string): Task[] => {
    return tasks.filter(t => t.date === date)
  }

  return {
    tasks,
    loading,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    getTasksForDate,
    refetch: fetchTasks,
  }
}

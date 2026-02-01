export interface Habit {
  id: string
  user_id: string
  name: string
  sort_order: number
  created_at: string
}

export interface HabitCompletion {
  id: string
  habit_id: string
  user_id: string
  date: string
  completed: boolean
}

export interface Task {
  id: string
  user_id: string
  date: string
  name: string
  completed: boolean
  sort_order: number
}

export interface User {
  id: string
  email: string
  created_at: string
}

// For creating new records
export type HabitInsert = Omit<Habit, 'id' | 'created_at'>
export type HabitCompletionInsert = Omit<HabitCompletion, 'id'>
export type TaskInsert = Omit<Task, 'id'>

// For updating records
export type HabitUpdate = Partial<Omit<Habit, 'id' | 'user_id' | 'created_at'>>
export type TaskUpdate = Partial<Omit<Task, 'id' | 'user_id'>>

'use client'

import { useState } from 'react'
import type { Task } from '@/types/database'
import { cn } from '@/lib/utils'

interface TasksListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onAdd: (name: string) => void
  onDelete: (id: string) => void
}

export function TasksList({ tasks, onToggle, onAdd, onDelete }: TasksListProps) {
  const [newTask, setNewTask] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const handleAdd = () => {
    if (newTask.trim()) {
      onAdd(newTask.trim())
      setNewTask('')
      setIsAdding(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd()
    } else if (e.key === 'Escape') {
      setIsAdding(false)
      setNewTask('')
    }
  }

  return (
    <div className="space-y-1">
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center gap-2 group">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="w-4 h-4 rounded border-gray-300 text-primary-green focus:ring-primary-green cursor-pointer"
          />
          <span
            className={cn(
              "text-xs flex-1 truncate",
              task.completed && "line-through text-gray-400"
            )}
          >
            {task.name}
          </span>
          <button
            onClick={() => onDelete(task.id)}
            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-xs"
          >
            ×
          </button>
        </div>
      ))}

      {isAdding ? (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (!newTask.trim()) setIsAdding(false)
            }}
            placeholder="New task..."
            className="flex-1 text-xs border-b border-gray-300 focus:border-primary-green outline-none py-1"
            autoFocus
          />
        </div>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="text-xs text-gray-400 hover:text-primary-green"
        >
          + Add task
        </button>
      )}
    </div>
  )
}

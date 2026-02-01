'use client'

import { useState } from 'react'
import { useHabits } from '@/lib/hooks/useHabits'
import { Trash2, GripVertical, Plus, Edit2, Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
  const { habits, addHabit, updateHabit, deleteHabit, loading } = useHabits()
  const [newHabitName, setNewHabitName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const handleAddHabit = async () => {
    if (newHabitName.trim()) {
      await addHabit(newHabitName.trim())
      setNewHabitName('')
      setIsAdding(false)
    }
  }

  const handleStartEdit = (id: string, name: string) => {
    setEditingId(id)
    setEditingName(name)
  }

  const handleSaveEdit = async () => {
    if (editingId && editingName.trim()) {
      await updateHabit(editingId, { name: editingName.trim() })
      setEditingId(null)
      setEditingName('')
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditingName('')
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this habit? All tracking data will be lost.')) {
      await deleteHabit(id)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-green"></div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-dark-green">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your habits and preferences</p>
      </div>

      {/* Habits Section */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <div className="bg-primary-green text-white font-bold py-4 px-6">
          My Habits ({habits.length})
        </div>

        <div className="p-6">
          {habits.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p className="mb-4">You haven&apos;t added any habits yet.</p>
              <p className="text-sm">Start by adding habits you want to track daily.</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {habits.map((habit, index) => (
                <li
                  key={habit.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-colors",
                    editingId === habit.id ? "border-primary-green bg-bg-green" : "border-gray-200 hover:bg-gray-50"
                  )}
                >
                  <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                  <span className="text-gray-400 text-sm w-6">{index + 1}.</span>

                  {editingId === habit.id ? (
                    <>
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveEdit()
                          if (e.key === 'Escape') handleCancelEdit()
                        }}
                        className="flex-1 px-2 py-1 border border-primary-green rounded focus:outline-none focus:ring-2 focus:ring-primary-green"
                        autoFocus
                      />
                      <button
                        onClick={handleSaveEdit}
                        className="p-1 text-primary-green hover:bg-primary-green hover:text-white rounded transition-colors"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="p-1 text-gray-400 hover:bg-gray-200 rounded transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 text-gray-700">{habit.name}</span>
                      <button
                        onClick={() => handleStartEdit(habit.id, habit.name)}
                        className="p-1 text-gray-400 hover:text-primary-green transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(habit.id)}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* Add Habit Form */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            {isAdding ? (
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddHabit()
                    if (e.key === 'Escape') {
                      setIsAdding(false)
                      setNewHabitName('')
                    }
                  }}
                  placeholder="Enter habit name..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
                  autoFocus
                />
                <button
                  onClick={handleAddHabit}
                  disabled={!newHabitName.trim()}
                  className="px-4 py-2 bg-primary-green text-white rounded-lg hover:bg-dark-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setIsAdding(false)
                    setNewHabitName('')
                  }}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAdding(true)}
                className="flex items-center gap-2 text-primary-green hover:text-dark-green transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Habit</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-bg-green rounded-xl p-6">
        <h2 className="text-lg font-bold text-dark-green mb-3">Tips for Better Habits</h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-primary-green">•</span>
            Start with 3-5 habits to avoid overwhelm
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-green">•</span>
            Make habits specific and measurable (e.g., &quot;Read 20 pages&quot; instead of &quot;Read more&quot;)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-green">•</span>
            Stack new habits with existing routines
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-green">•</span>
            Focus on consistency over perfection
          </li>
        </ul>
      </div>
    </div>
  )
}

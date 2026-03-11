import { useState } from 'react'
import { ACTIVITIES } from '../lib/constants'
import { getCustomActivities, saveCustomActivity } from '../lib/storage'

export default function ActivityGrid({ selected, onToggle }) {
  const [customs, setCustoms] = useState(getCustomActivities)
  const [showInput, setShowInput] = useState(false)
  const [customName, setCustomName] = useState('')

  const allActivities = [...ACTIVITIES, ...customs]

  function handleAddCustom() {
    const trimmed = customName.trim()
    if (!trimmed) return
    if (allActivities.includes(trimmed)) {
      // Already exists — just select it
      if (!selected.includes(trimmed)) onToggle(trimmed)
    } else {
      saveCustomActivity(trimmed)
      setCustoms(getCustomActivities())
      onToggle(trimmed)
    }
    setCustomName('')
    setShowInput(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddCustom()
    } else if (e.key === 'Escape') {
      setShowInput(false)
      setCustomName('')
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 justify-center">
        {allActivities.map((activity) => {
          const isSelected = selected.includes(activity)
          return (
            <button
              key={activity}
              onClick={() => onToggle(activity)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-teal-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {activity}
            </button>
          )
        })}
        {!showInput && (
          <button
            onClick={() => setShowInput(true)}
            className="px-3 py-1.5 rounded-full text-sm font-medium border-2 border-dashed border-slate-300 text-slate-400 hover:border-teal-400 hover:text-teal-500 transition-all"
          >
            + Custom
          </button>
        )}
      </div>

      {showInput && (
        <div className="flex items-center gap-2 justify-center animate-fade-in">
          <input
            type="text"
            value={customName}
            onChange={(e) => setCustomName(e.target.value.slice(0, 30))}
            onKeyDown={handleKeyDown}
            placeholder="Activity name..."
            maxLength={30}
            autoFocus
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent w-40"
          />
          <button
            onClick={handleAddCustom}
            disabled={!customName.trim()}
            className="px-3 py-1.5 rounded-lg bg-teal-500 text-white text-sm font-medium hover:bg-teal-600 transition disabled:opacity-40"
          >
            Add
          </button>
          <button
            onClick={() => { setShowInput(false); setCustomName('') }}
            className="px-2 py-1.5 rounded-lg text-slate-400 hover:text-slate-600 text-sm transition"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}

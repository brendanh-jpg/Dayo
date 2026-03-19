import { useState } from 'react'
import { ACTIVITIES } from '../lib/constants'
import { PS } from '../lib/theme'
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
              className="transition-all"
              style={{
                height: 36,
                padding: '0 14px',
                borderRadius: 20,
                border: `1.5px solid ${isSelected ? PS.pink : PS.border}`,
                background: isSelected ? PS.pinkLight : PS.warmWhite,
                fontSize: 13,
                cursor: 'pointer',
                color: isSelected ? PS.plum : PS.textSecondary,
                fontWeight: isSelected ? 500 : 400,
              }}
            >
              {activity}
            </button>
          )
        })}
        {!showInput && (
          <button
            onClick={() => setShowInput(true)}
            className="transition-all"
            style={{
              height: 36,
              padding: '0 14px',
              borderRadius: 20,
              border: `2px dashed ${PS.mauveLight}`,
              background: 'transparent',
              fontSize: 13,
              cursor: 'pointer',
              color: PS.textMuted,
            }}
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
            className="px-3 py-1.5 rounded-lg text-sm focus:outline-none w-40"
            style={{
              border: `1.5px solid ${PS.border}`,
              background: PS.cream,
              color: PS.textPrimary,
            }}
            onFocus={(e) => (e.target.style.borderColor = PS.pink)}
            onBlur={(e) => (e.target.style.borderColor = PS.border)}
          />
          <button
            onClick={handleAddCustom}
            disabled={!customName.trim()}
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-white transition disabled:opacity-40"
            style={{ background: PS.pink }}
          >
            Add
          </button>
          <button
            onClick={() => { setShowInput(false); setCustomName('') }}
            className="px-2 py-1.5 rounded-lg text-sm transition"
            style={{ color: PS.textMuted }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}

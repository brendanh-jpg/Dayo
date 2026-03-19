import { MOODS } from '../lib/constants'
import { PS } from '../lib/theme'

export default function MoodPicker({ selected, onSelect }) {
  return (
    <div className="flex justify-center gap-3 flex-wrap">
      {MOODS.map((mood) => {
        const isActive = selected === mood.value
        return (
          <button
            key={mood.value}
            onClick={() => onSelect(mood.value)}
            className="flex flex-col items-center justify-center gap-1.5"
            style={{
              width: 72,
              height: 88,
              borderRadius: 16,
              border: isActive ? `3px solid ${mood.ring}` : `2px solid ${PS.border}`,
              background: isActive ? mood.color : PS.warmWhite,
              transform: isActive ? 'scale(1.1)' : 'scale(1)',
              boxShadow: isActive ? `0 4px 20px ${mood.accent}40` : 'none',
              cursor: 'pointer',
              transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
              padding: 0,
            }}
          >
            <span className="text-3xl leading-none">{mood.emoji}</span>
            <span
              className="text-xs font-medium"
              style={{ color: isActive ? mood.ring : PS.textMuted }}
            >
              {mood.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

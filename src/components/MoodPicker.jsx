import { MOODS } from '../lib/constants'

export default function MoodPicker({ selected, onSelect }) {
  return (
    <div className="flex justify-center gap-3">
      {MOODS.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onSelect(mood.value)}
          className="flex flex-col items-center gap-1 p-2 rounded-xl transition-all"
          style={{
            background: selected === mood.value ? mood.color + '20' : 'transparent',
            outline: selected === mood.value ? `2px solid ${mood.color}` : '2px solid transparent',
          }}
        >
          <span className="text-3xl">{mood.emoji}</span>
          <span className="text-xs font-medium text-slate-600">{mood.label}</span>
        </button>
      ))}
    </div>
  )
}

import { PS } from '../lib/theme'

export default function NoteInput({ value, onChange }) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, 300))}
        placeholder="Start writing here... let it flow ✍️"
        maxLength={300}
        rows={3}
        className="w-full px-4 py-3 rounded-xl text-sm resize-vertical focus:outline-none"
        style={{
          border: `1.5px solid ${PS.border}`,
          background: PS.cream,
          color: PS.textPrimary,
          lineHeight: 1.7,
          fontFamily: 'inherit',
          transition: 'border-color 0.2s',
        }}
        onFocus={(e) => (e.target.style.borderColor = PS.pink)}
        onBlur={(e) => (e.target.style.borderColor = PS.border)}
      />
      <div className="flex justify-between items-center mt-1.5 px-1">
        <span className="text-xs" style={{ color: PS.textMuted }}>
          {value.length} characters
        </span>
        <span className="text-xs" style={{ color: PS.textMuted }}>
          {value.split(/\s+/).filter(Boolean).length} words
        </span>
      </div>
    </div>
  )
}

export default function NoteInput({ value, onChange }) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, 300))}
        placeholder="Add a note about your day..."
        maxLength={300}
        rows={3}
        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
      />
      <p className="text-right text-xs text-slate-400 mt-1">{value.length}/300</p>
    </div>
  )
}

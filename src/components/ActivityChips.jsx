import { useState } from 'react'
import { PS } from '../lib/theme'

export default function ActivityChips({ activities, onUpdateNote }) {
  const [editingActivity, setEditingActivity] = useState(null)
  const [editNote, setEditNote] = useState('')

  function openNoteModal(activity) {
    setEditingActivity(activity.name)
    setEditNote(activity.note || '')
  }

  function handleSaveNote() {
    onUpdateNote(editingActivity, editNote)
    setEditingActivity(null)
    setEditNote('')
  }

  function handleClearNote() {
    onUpdateNote(editingActivity, '')
    setEditingActivity(null)
    setEditNote('')
  }

  if (activities.length === 0) return null

  return (
    <>
      <div className="flex flex-wrap gap-2 justify-center">
        {activities.map((a) => (
          <button
            key={a.name}
            onClick={() => openNoteModal(a)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all"
            style={{
              background: PS.pinkPale,
              color: PS.plum,
            }}
          >
            {a.name}
            {a.note ? (
              <span
                className="w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center"
                style={{ background: PS.pink }}
              >
                ✎
              </span>
            ) : (
              <span className="text-xs" style={{ color: PS.mauve }}>✎</span>
            )}
          </button>
        ))}
      </div>

      {editingActivity && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50 px-4 pb-4">
          <div
            className="rounded-2xl p-5 max-w-sm w-full space-y-4 animate-fade-in"
            style={{ background: PS.warmWhite }}
          >
            <div className="text-center">
              <span
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{ background: PS.pinkLight, color: PS.plum }}
              >
                {editingActivity}
              </span>
              <p className="text-xs mt-2" style={{ color: PS.textMuted }}>
                Add a note for this activity
              </p>
            </div>

            <textarea
              value={editNote}
              onChange={(e) => setEditNote(e.target.value.slice(0, 200))}
              placeholder="What happened with this activity..."
              maxLength={200}
              rows={3}
              autoFocus
              className="w-full px-3 py-2 rounded-lg text-sm resize-none focus:outline-none"
              style={{
                border: `1.5px solid ${PS.border}`,
                background: PS.cream,
                color: PS.textPrimary,
              }}
              onFocus={(e) => (e.target.style.borderColor = PS.pink)}
              onBlur={(e) => (e.target.style.borderColor = PS.border)}
            />
            <p className="text-right text-xs -mt-3" style={{ color: PS.textMuted }}>
              {editNote.length}/200
            </p>

            <div className="flex gap-2">
              {editNote && (
                <button
                  onClick={handleClearNote}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition"
                  style={{ color: PS.coralDeep, background: PS.coral }}
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => { setEditingActivity(null); setEditNote('') }}
                className="flex-1 py-2 rounded-xl text-sm font-medium transition"
                style={{ color: PS.textSecondary, background: PS.pinkPale }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNote}
                className="flex-1 py-2 rounded-xl text-sm font-medium text-white transition"
                style={{ background: PS.pink }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

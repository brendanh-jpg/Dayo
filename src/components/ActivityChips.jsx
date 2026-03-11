import { useState } from 'react'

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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-teal-50 text-teal-700 hover:bg-teal-100 transition-all"
          >
            {a.name}
            {a.note ? (
              <span className="w-4 h-4 rounded-full bg-teal-500 text-white text-[10px] flex items-center justify-center">✎</span>
            ) : (
              <span className="text-teal-400 text-xs">✎</span>
            )}
          </button>
        ))}
      </div>

      {editingActivity && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50 px-4 pb-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-fade-in">
            <div className="text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium">
                {editingActivity}
              </span>
              <p className="text-xs text-slate-400 mt-2">Add a note for this activity</p>
            </div>

            <textarea
              value={editNote}
              onChange={(e) => setEditNote(e.target.value.slice(0, 200))}
              placeholder="What happened with this activity..."
              maxLength={200}
              rows={3}
              autoFocus
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
            />
            <p className="text-right text-xs text-slate-400 -mt-3">{editNote.length}/200</p>

            <div className="flex gap-2">
              {editNote && (
                <button
                  onClick={handleClearNote}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 transition"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => { setEditingActivity(null); setEditNote('') }}
                className="flex-1 py-2 rounded-xl text-sm font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNote}
                className="flex-1 py-2 rounded-xl text-sm font-medium text-white bg-teal-500 hover:bg-teal-600 transition"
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

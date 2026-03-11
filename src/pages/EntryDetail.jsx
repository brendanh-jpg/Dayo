import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getEntryById, updateEntry, deleteEntry } from '../lib/storage'
import { getMood } from '../lib/constants'
import MoodPicker from '../components/MoodPicker'
import ActivityGrid from '../components/ActivityGrid'
import ActivityChips from '../components/ActivityChips'
import NoteInput from '../components/NoteInput'

export default function EntryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [entry, setEntry] = useState(null)
  const [editing, setEditing] = useState(false)
  const [mood, setMood] = useState(null)
  const [activities, setActivities] = useState([])
  const [note, setNote] = useState('')
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    const e = getEntryById(id)
    if (!e) {
      navigate('/history')
      return
    }
    setEntry(e)
    setMood(e.mood)
    setActivities(e.activities || [])
    setNote(e.note)
  }, [id, navigate])

  if (!entry) return null

  const moodData = getMood(mood)
  const selectedNames = activities.map((a) => a.name)

  function toggleActivity(name) {
    setActivities((prev) => {
      const exists = prev.find((a) => a.name === name)
      if (exists) return prev.filter((a) => a.name !== name)
      return [...prev, { name, note: '' }]
    })
  }

  function updateActivityNote(name, actNote) {
    setActivities((prev) =>
      prev.map((a) => (a.name === name ? { ...a, note: actNote } : a))
    )
  }

  function handleSave() {
    if (!mood) return
    updateEntry(entry.id, { mood, activities, note })
    setEntry({ ...entry, mood, activities, note })
    setEditing(false)
  }

  function handleDelete() {
    deleteEntry(entry.id)
    navigate('/history')
  }

  const dateLabel = new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const timeLabel = new Date(entry.createdAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <div className="px-4 py-6 space-y-4">
      <button onClick={() => navigate('/history')} className="text-sm text-teal-600 font-medium">
        ← Back to History
      </button>

      <div>
        <h1 className="text-lg font-bold text-slate-800">{dateLabel}</h1>
        <p className="text-sm text-slate-400">{timeLabel}</p>
      </div>

      {editing ? (
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">Mood</h2>
            <MoodPicker selected={mood} onSelect={setMood} />
          </div>
          <div className="border-t border-slate-100" />
          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">Activities</h2>
            <ActivityGrid selected={selectedNames} onToggle={toggleActivity} />
          </div>
          {activities.length > 0 && (
            <>
              <div className="border-t border-slate-100" />
              <div>
                <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">
                  Activity notes <span className="normal-case text-slate-300">(tap ✎ to add)</span>
                </h2>
                <ActivityChips activities={activities} onUpdateNote={updateActivityNote} />
              </div>
            </>
          )}
          <div className="border-t border-slate-100" />
          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">General note</h2>
            <NoteInput value={note} onChange={setNote} />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setMood(entry.mood)
                setActivities(entry.activities || [])
                setNote(entry.note)
                setEditing(false)
              }}
              className="flex-1 py-3 rounded-xl font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!mood}
              className="flex-1 py-3 rounded-xl font-semibold text-white transition disabled:opacity-40"
              style={{ backgroundColor: mood ? getMood(mood).color : '#94a3b8' }}
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4 text-center">
          <div className="text-5xl">{moodData?.emoji}</div>
          <p className="font-semibold text-lg" style={{ color: moodData?.color }}>
            {moodData?.label}
          </p>
          {activities.length > 0 && (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2 justify-center">
                {activities.map((a) => (
                  <span key={a.name} className="px-3 py-1 bg-slate-100 rounded-full text-sm text-slate-600">
                    {a.name}
                  </span>
                ))}
              </div>
              {activities.some((a) => a.note) && (
                <div className="space-y-1 text-left mt-3">
                  {activities.filter((a) => a.note).map((a) => (
                    <div key={a.name} className="bg-slate-50 rounded-lg px-3 py-2">
                      <span className="text-xs font-medium text-teal-600">{a.name}</span>
                      <p className="text-sm text-slate-500">{a.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {note && <p className="text-sm text-slate-500 italic">"{note}"</p>}

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setEditing(true)}
              className="flex-1 py-2.5 rounded-xl font-semibold bg-teal-500 text-white hover:bg-teal-600 transition"
            >
              Edit
            </button>
            <button
              onClick={() => setShowDelete(true)}
              className="flex-1 py-2.5 rounded-xl font-semibold bg-red-50 text-red-500 hover:bg-red-100 transition"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h3 className="font-bold text-slate-800 text-center">Delete Entry?</h3>
            <p className="text-sm text-slate-500 text-center">
              This will permanently remove this entry. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 py-2.5 rounded-xl font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 rounded-xl font-semibold bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

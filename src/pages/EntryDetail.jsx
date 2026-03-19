import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getEntryById, updateEntry, deleteEntry } from '../lib/storage'
import { getMood } from '../lib/constants'
import { PS } from '../lib/theme'
import MoodPicker from '../components/MoodPicker'
import ActivityGrid from '../components/ActivityGrid'
import ActivityChips from '../components/ActivityChips'
import NoteInput from '../components/NoteInput'

export default function EntryDetail({ isMobile }) {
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
    <div style={{ padding: isMobile ? '24px 16px' : '32px 0', maxWidth: 600 }} className="space-y-5">
      <button
        onClick={() => navigate('/history')}
        className="text-sm font-medium"
        style={{ color: PS.pink }}
      >
        ← Back to History
      </button>

      <div>
        <h1 className="text-lg font-semibold" style={{ color: PS.plum }}>{dateLabel}</h1>
        <p className="text-sm" style={{ color: PS.textMuted }}>{timeLabel}</p>
      </div>

      {editing ? (
        <div
          className="rounded-2xl p-6 space-y-6"
          style={{ background: PS.warmWhite, border: `1.5px solid ${PS.border}` }}
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider mb-3 text-center" style={{ color: PS.mauve }}>
              Mood
            </div>
            <MoodPicker selected={mood} onSelect={setMood} />
          </div>
          <div style={{ height: 1, background: PS.border }} />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider mb-3 text-center" style={{ color: PS.mauve }}>
              Activities
            </div>
            <ActivityGrid selected={selectedNames} onToggle={toggleActivity} />
          </div>
          {activities.length > 0 && (
            <>
              <div style={{ height: 1, background: PS.border }} />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider mb-3 text-center" style={{ color: PS.mauve }}>
                  Activity notes <span className="normal-case font-normal" style={{ color: PS.textMuted }}>(tap ✎ to add)</span>
                </div>
                <ActivityChips activities={activities} onUpdateNote={updateActivityNote} />
              </div>
            </>
          )}
          <div style={{ height: 1, background: PS.border }} />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider mb-3 text-center" style={{ color: PS.mauve }}>
              General note
            </div>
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
              className="flex-1 py-3 rounded-xl font-semibold transition"
              style={{ background: PS.pinkPale, color: PS.textSecondary }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!mood}
              className="flex-1 py-3 rounded-xl font-semibold text-white transition disabled:opacity-40"
              style={{ background: mood ? `linear-gradient(135deg, ${PS.pink}, ${PS.plum})` : PS.mauveLight }}
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div
          className="rounded-2xl p-6 space-y-4 text-center"
          style={{ background: PS.warmWhite, border: `1.5px solid ${PS.border}` }}
        >
          <div className="text-5xl">{moodData?.emoji}</div>
          <p className="font-semibold text-lg" style={{ color: moodData?.ring }}>
            {moodData?.label}
          </p>
          {activities.length > 0 && (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2 justify-center">
                {activities.map((a) => (
                  <span
                    key={a.name}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{ background: PS.pinkLight, color: PS.plum }}
                  >
                    {a.name}
                  </span>
                ))}
              </div>
              {activities.some((a) => a.note) && (
                <div className="space-y-1 text-left mt-3">
                  {activities.filter((a) => a.note).map((a) => (
                    <div
                      key={a.name}
                      className="rounded-lg px-3 py-2"
                      style={{ background: PS.pinkPale }}
                    >
                      <span className="text-xs font-medium" style={{ color: PS.pink }}>{a.name}</span>
                      <p className="text-sm" style={{ color: PS.textSecondary }}>{a.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {note && <p className="text-sm italic" style={{ color: PS.textSecondary }}>"{note}"</p>}

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setEditing(true)}
              className="flex-1 py-2.5 rounded-xl font-semibold text-white transition"
              style={{ background: PS.pink }}
            >
              Edit
            </button>
            <button
              onClick={() => setShowDelete(true)}
              className="flex-1 py-2.5 rounded-xl font-semibold transition"
              style={{ background: PS.coral, color: PS.coralDeep }}
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div
            className="rounded-2xl p-6 max-w-sm w-full space-y-4 animate-fade-in"
            style={{ background: PS.warmWhite }}
          >
            <h3 className="font-bold text-center" style={{ color: PS.plum }}>Delete Entry?</h3>
            <p className="text-sm text-center" style={{ color: PS.textSecondary }}>
              This will permanently remove this entry. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 py-2.5 rounded-xl font-semibold transition"
                style={{ background: PS.pinkPale, color: PS.textSecondary }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 rounded-xl font-semibold text-white transition"
                style={{ background: PS.coralDeep }}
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

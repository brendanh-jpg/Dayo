import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getEntriesByDate, saveEntry, todayString } from '../lib/storage'
import { getMood } from '../lib/constants'
import MoodPicker from '../components/MoodPicker'
import ActivityGrid from '../components/ActivityGrid'
import ActivityChips from '../components/ActivityChips'
import NoteInput from '../components/NoteInput'

export default function Today() {
  const today = todayString()
  const navigate = useNavigate()
  const [entries, setEntries] = useState([])
  const [showForm, setShowForm] = useState(true)
  const [mood, setMood] = useState(null)
  const [activities, setActivities] = useState([]) // [{ name, note }]
  const [note, setNote] = useState('')
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    const todayEntries = getEntriesByDate(today)
    setEntries(todayEntries)
    if (todayEntries.length > 0) setShowForm(false)
  }, [today])

  function resetForm() {
    setMood(null)
    setActivities([])
    setNote('')
  }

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
    saveEntry({ date: today, mood, activities, note })
    setEntries(getEntriesByDate(today))
    resetForm()
    setShowForm(false)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
  }

  function handleNewEntry() {
    resetForm()
    setShowForm(true)
  }

  const dateLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const selectedNames = activities.map((a) => a.name)

  return (
    <div className="px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-1">
        <p className="text-sm font-medium text-teal-600 tracking-wide uppercase">{dateLabel}</p>
        <h1 className="text-2xl font-bold text-slate-800">{greeting()} 👋</h1>
        {entries.length > 0 && !showForm && (
          <p className="text-sm text-slate-400">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'} today
          </p>
        )}
      </div>

      {/* New entry form */}
      {showForm ? (
        <div className="bg-white rounded-2xl p-8 shadow-md space-y-7 animate-fade-in">
          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center">
              How are you feeling?
            </h2>
            <MoodPicker selected={mood} onSelect={setMood} />
          </div>

          <div className="border-t border-slate-100" />

          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center">
              What are you up to?
            </h2>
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
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center">
              General note
            </h2>
            <NoteInput value={note} onChange={setNote} />
          </div>

          <div className="flex gap-3 pt-2">
            {entries.length > 0 && (
              <button
                onClick={() => { setShowForm(false); resetForm() }}
                className="flex-1 py-3.5 rounded-xl font-semibold bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
              >
                Cancel
              </button>
            )}
            <button
              onClick={handleSave}
              disabled={!mood}
              className="flex-1 py-3.5 rounded-xl font-semibold text-white transition disabled:opacity-40 shadow-sm"
              style={{ backgroundColor: mood ? getMood(mood).color : '#94a3b8' }}
            >
              Save Entry
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={handleNewEntry}
          className="w-full py-4 rounded-2xl border-2 border-dashed border-teal-300 text-teal-600 font-semibold hover:bg-teal-50 hover:border-teal-400 transition-all flex items-center justify-center gap-2"
        >
          <span className="text-xl">+</span>
          <span>New Entry</span>
        </button>
      )}

      {/* Saved toast */}
      {justSaved && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg animate-fade-in z-50">
          ✓ Entry saved!
        </div>
      )}

      {/* Today's entries feed */}
      {entries.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Today's entries
          </h2>
          {entries.map((entry, i) => {
            const moodData = getMood(entry.mood)
            const time = new Date(entry.createdAt).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            })
            return (
              <button
                key={entry.id}
                onClick={() => navigate(`/entry/${entry.id}`)}
                className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center gap-4 text-left hover:shadow-md transition-all animate-fade-in"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{ backgroundColor: moodData.color + '18' }}
                >
                  {moodData.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-700">{moodData.label}</span>
                    {entry.activities.map((a) => (
                      <span
                        key={a.name}
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ backgroundColor: moodData.color + '18', color: moodData.color }}
                      >
                        {a.name}
                      </span>
                    ))}
                  </div>
                  {entry.note && (
                    <p className="text-sm text-slate-400 truncate mt-0.5">{entry.note}</p>
                  )}
                </div>
                <span className="text-xs text-slate-300 shrink-0">{time}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

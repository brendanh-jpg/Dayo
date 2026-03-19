import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getEntriesByDate, saveEntry, todayString } from '../lib/storage'
import { getMood, TAGS } from '../lib/constants'
import { PS } from '../lib/theme'
import MoodPicker from '../components/MoodPicker'
import ActivityGrid from '../components/ActivityGrid'
import ActivityChips from '../components/ActivityChips'
import NoteInput from '../components/NoteInput'

const PROMPTS = [
  "What\u2019s one thing that made you smile today? It can be big or tiny \ud83c\udf31",
  "If your feelings were weather, what would today look like? \ud83c\udf26\ufe0f",
  "Name one person who made your day better and why \ud83d\udc9c",
  "What\u2019s something you\u2019re looking forward to this week? \u2728",
  "If you could tell your morning self one thing, what would it be? \ud83c\udf0c",
  "What\u2019s a sound, smell, or taste that made you happy today? \ud83c\udf3a",
]

export default function Today({ isMobile }) {
  const today = todayString()
  const navigate = useNavigate()
  const [entries, setEntries] = useState([])
  const [showForm, setShowForm] = useState(true)
  const [mood, setMood] = useState(null)
  const [activities, setActivities] = useState([])
  const [selectedTags, setSelectedTags] = useState([])
  const [note, setNote] = useState('')
  const [justSaved, setJustSaved] = useState(false)
  const [currentPrompt, setCurrentPrompt] = useState(0)

  useEffect(() => {
    const todayEntries = getEntriesByDate(today)
    setEntries(todayEntries)
    if (todayEntries.length > 0) setShowForm(false)
  }, [today])

  function resetForm() { setMood(null); setActivities([]); setSelectedTags([]); setNote('') }

  function toggleActivity(name) {
    setActivities((prev) => {
      const exists = prev.find((a) => a.name === name)
      if (exists) return prev.filter((a) => a.name !== name)
      return [...prev, { name, note: '' }]
    })
  }

  function updateActivityNote(name, actNote) {
    setActivities((prev) => prev.map((a) => (a.name === name ? { ...a, note: actNote } : a)))
  }

  function toggleTag(label) {
    setSelectedTags((prev) => prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label])
  }

  function handleSave() {
    if (!mood) return
    saveEntry({ date: today, mood, activities, note })
    setEntries(getEntriesByDate(today))
    resetForm()
    setShowForm(false)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2500)
  }

  function handleNewEntry() { resetForm(); setShowForm(true) }

  const dateLabel = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  const selectedNames = activities.map((a) => a.name)
  const moodData = mood ? getMood(mood) : null

  const mainContent = (
    <>
      {showForm ? (
        <div className="rounded-2xl p-6 md:p-8 space-y-7 animate-fade-in"
          style={{ background: PS.white, border: `1px solid ${PS.grayBorder}` }}>

          {/* Header */}
          <div className="text-center mb-2">
            <div className="text-sm mb-1" style={{ color: PS.textMuted }}>{dateLabel}</div>
            <h1 className="text-2xl font-bold" style={{ color: PS.navy }}>
              How are you <span style={{ color: PS.mauveAccent }}>feeling</span>?
            </h1>
          </div>

          <MoodPicker selected={mood} onSelect={setMood} />

          {/* Mood label */}
          <div className="text-center" style={{ minHeight: 32 }}>
            {moodData ? (
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium animate-pop-in"
                style={{ background: moodData.color, color: moodData.ring }}>
                Feeling {moodData.label.toLowerCase()} {moodData.emoji}
              </span>
            ) : (
              <span className="text-sm" style={{ color: PS.textMuted }}>Tap a mood to check in</span>
            )}
          </div>

          <div style={{ height: 1, background: PS.grayBorder }} />

          {/* Prompt card */}
          <div className="rounded-2xl p-4 relative"
            style={{ background: PS.offWhite, border: `1px solid ${PS.grayBorder}` }}>
            <div className="text-xs font-medium uppercase mb-1.5"
              style={{ color: PS.mauveAccent, letterSpacing: '0.8px' }}>Today's prompt</div>
            <div className="text-sm pr-9" style={{ color: PS.textBody, lineHeight: 1.5 }}>
              {PROMPTS[currentPrompt]}
            </div>
            <button onClick={() => setCurrentPrompt((p) => (p + 1) % PROMPTS.length)}
              className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-sm transition-transform hover:rotate-180"
              style={{ background: PS.mauvePale, color: PS.mauve }}>🔄</button>
          </div>

          {/* Journal textarea */}
          <div>
            <div className="text-xs font-medium uppercase tracking-wider mb-3 text-center"
              style={{ color: PS.mauveAccent }}>Write about your day</div>
            <NoteInput value={note} onChange={setNote} />
          </div>

          <div style={{ height: 1, background: PS.grayBorder }} />

          {/* Activities */}
          <div>
            <div className="text-xs font-medium uppercase tracking-wider mb-3 text-center"
              style={{ color: PS.mauveAccent }}>What are you up to?</div>
            <ActivityGrid selected={selectedNames} onToggle={toggleActivity} />
          </div>

          {activities.length > 0 && (
            <>
              <div style={{ height: 1, background: PS.grayBorder }} />
              <div>
                <div className="text-xs font-medium uppercase tracking-wider mb-3 text-center"
                  style={{ color: PS.mauveAccent }}>
                  Activity notes <span className="normal-case font-normal" style={{ color: PS.textMuted }}>(tap ✎ to add)</span>
                </div>
                <ActivityChips activities={activities} onUpdateNote={updateActivityNote} />
              </div>
            </>
          )}

          <div style={{ height: 1, background: PS.grayBorder }} />

          {/* Emoji tags */}
          <div>
            <div className="text-xs font-medium uppercase tracking-wider mb-3 text-center"
              style={{ color: PS.mauveAccent }}>How would you describe it?</div>
            <div className="flex gap-2 flex-wrap justify-center">
              {TAGS.map((tag) => {
                const isActive = selectedTags.includes(tag.label)
                return (
                  <button key={tag.label} onClick={() => toggleTag(tag.label)}
                    className="flex items-center gap-1 transition-all"
                    style={{
                      height: 36, padding: '0 14px', borderRadius: PS.btnRadius,
                      border: `1.5px solid ${isActive ? PS.mauve : PS.grayBorder}`,
                      background: isActive ? PS.mauve : PS.white,
                      fontSize: 13, color: isActive ? PS.white : PS.textSecondary,
                      fontWeight: isActive ? 500 : 400,
                    }}>
                    <span className="text-base">{tag.emoji}</span>{tag.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Save */}
          <div className="flex gap-3 pt-2">
            {entries.length > 0 && (
              <button onClick={() => { setShowForm(false); resetForm() }}
                className="flex-1 py-3 rounded-full font-medium transition"
                style={{ background: PS.grayLight, color: PS.textSecondary, border: `1px solid ${PS.grayBorder}` }}>
                Cancel
              </button>
            )}
            <button onClick={handleSave} disabled={!mood}
              className="flex-1 py-3 rounded-full font-medium text-white transition disabled:opacity-40 flex items-center justify-center gap-2"
              style={{ background: mood ? PS.mauve : PS.mauveLight, cursor: !mood ? 'not-allowed' : 'pointer' }}>
              Save Entry
            </button>
          </div>
        </div>
      ) : (
        <button onClick={handleNewEntry}
          className="w-full py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2"
          style={{ border: `1.5px solid ${PS.grayBorder}`, color: PS.mauve, background: PS.white }}>
          <span className="text-xl">+</span><span>New Entry</span>
        </button>
      )}
    </>
  )

  const sidebarContent = (
    <div className="space-y-6">
      {/* Stats card */}
      <div className="rounded-2xl p-5" style={{ background: PS.offWhite, border: `1px solid ${PS.grayBorder}` }}>
        <div className="flex justify-around text-center">
          {[
            { emoji: '🔥', val: entries.length, label: 'today' },
            { emoji: '📝', val: getEntriesByDate(today).length || 0, label: 'entries' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-xl font-bold" style={{ color: PS.navy }}>
                <span className="mr-1">{s.emoji}</span>{s.val}
              </div>
              <div className="text-xs mt-1" style={{ color: PS.textMuted }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's entries */}
      {entries.length > 0 && (
        <div className="rounded-2xl p-5" style={{ background: PS.white, border: `1px solid ${PS.grayBorder}` }}>
          <div className="text-sm font-medium mb-3" style={{ color: PS.navy }}>Today's entries</div>
          {entries.map((entry, i) => {
            const mData = getMood(entry.mood)
            const time = new Date(entry.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
            return (
              <button key={entry.id} onClick={() => navigate(`/entry/${entry.id}`)}
                className="w-full flex items-center gap-3 py-3 text-left animate-fade-in"
                style={{ borderBottom: i < entries.length - 1 ? `1px solid ${PS.grayBorder}` : 'none', animationDelay: `${i * 60}ms` }}>
                <span className="text-2xl">{mData.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium" style={{ color: PS.textMuted }}>{time}</div>
                  <div className="text-sm truncate" style={{ color: PS.textBody }}>
                    {entry.activities.map((a) => a.name).join(', ') || mData.label}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )

  return (
    <div className="animate-fade-in"
      style={{
        padding: isMobile ? '20px 16px' : '32px 0',
        display: isMobile ? 'block' : 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 320px',
        gap: 32,
      }}>
      <div className="space-y-6">{mainContent}</div>
      {!isMobile && <aside>{sidebarContent}</aside>}

      {justSaved && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg animate-fade-in z-50"
          style={{ background: PS.mauve }}>
          Entry saved!
        </div>
      )}
    </div>
  )
}

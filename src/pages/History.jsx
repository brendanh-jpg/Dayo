import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getEntries } from '../lib/storage'
import { getMood } from '../lib/constants'
import { PS } from '../lib/theme'
import Calendar from '../components/Calendar'

export default function History({ isMobile }) {
  const navigate = useNavigate()
  const entries = getEntries()
  const [view, setView] = useState('calendar')
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())

  return (
    <div style={{ padding: isMobile ? '24px 16px' : '32px 0' }} className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ color: PS.navy }}>History</h1>
        <div className="flex rounded-full p-0.5" style={{ background: PS.offWhite, border: `1px solid ${PS.grayBorder}` }}>
          {['calendar', 'list'].map((v) => (
            <button key={v} onClick={() => setView(v)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition capitalize"
              style={{
                background: view === v ? PS.mauve : 'transparent',
                color: view === v ? PS.white : PS.textMuted,
              }}>{v}</button>
          ))}
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-16" style={{ color: PS.textMuted }}>
          <p className="text-4xl mb-3">📝</p>
          <p className="font-medium">No entries yet</p>
          <p className="text-sm">Start by logging your mood today!</p>
        </div>
      ) : view === 'calendar' ? (
        <div className="rounded-2xl p-5" style={{ background: PS.white, border: `1px solid ${PS.grayBorder}` }}>
          <Calendar entries={entries} year={year} month={month} onChangeMonth={(y, m) => { setYear(y); setMonth(m) }} />
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry, i) => {
            const mood = getMood(entry.mood)
            return (
              <button key={entry.id} onClick={() => navigate(`/entry/${entry.id}`)}
                className="w-full rounded-xl p-4 flex items-center gap-3 text-left transition-all animate-fade-in"
                style={{ background: PS.white, border: `1px solid ${PS.grayBorder}`, animationDelay: `${i * 40}ms` }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0"
                  style={{ backgroundColor: mood.color }}>{mood.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium" style={{ color: PS.navy }}>
                      {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="text-xs font-medium" style={{ color: mood.ring }}>{mood.label}</span>
                  </div>
                  {entry.activities?.length > 0 && (
                    <p className="text-xs mt-0.5 truncate" style={{ color: PS.textMuted }}>{entry.activities.map((a) => a.name).join(', ')}</p>
                  )}
                  {entry.note && <p className="text-xs mt-0.5 truncate" style={{ color: PS.textMuted }}>{entry.note}</p>}
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

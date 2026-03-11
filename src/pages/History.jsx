import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { getEntries } from '../lib/storage'
import { getMood } from '../lib/constants'
import Calendar from '../components/Calendar'

export default function History() {
  const navigate = useNavigate()
  const entries = getEntries()
  const [view, setView] = useState('calendar')

  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())

  function handleChangeMonth(y, m) {
    setYear(y)
    setMonth(m)
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">History</h1>
        <div className="flex bg-slate-100 rounded-lg p-0.5">
          <button
            onClick={() => setView('calendar')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition ${
              view === 'calendar' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-500'
            }`}
          >
            Calendar
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition ${
              view === 'list' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-500'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-4xl mb-3">📝</p>
          <p className="font-medium">No entries yet</p>
          <p className="text-sm">Start by logging your mood today!</p>
        </div>
      ) : view === 'calendar' ? (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <Calendar entries={entries} year={year} month={month} onChangeMonth={handleChangeMonth} />
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry) => {
            const mood = getMood(entry.mood)
            return (
              <button
                key={entry.id}
                onClick={() => navigate(`/entry/${entry.id}`)}
                className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center gap-3 text-left hover:shadow-md transition"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0"
                  style={{ backgroundColor: mood.color + '20' }}
                >
                  {mood.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                      {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <span className="text-xs font-medium" style={{ color: mood.color }}>
                      {mood.label}
                    </span>
                  </div>
                  {entry.activities && entry.activities.length > 0 && (
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                      {entry.activities.map((a) => a.name).join(', ')}
                    </p>
                  )}
                  {entry.note && (
                    <p className="text-xs text-slate-400 mt-0.5 truncate">{entry.note}</p>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMood } from '../lib/constants'
import { PS } from '../lib/theme'

export default function Calendar({ entries, year, month, onChangeMonth }) {
  const navigate = useNavigate()

  const entryMap = useMemo(() => {
    const map = {}
    entries.forEach((e) => {
      ;(map[e.date] = map[e.date] || []).push(e)
    })
    return map
  }, [entries])

  const firstDay = new Date(year, month, 1)
  const startDow = firstDay.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < startDow; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  function handlePrev() {
    const prev = month === 0 ? { y: year - 1, m: 11 } : { y: year, m: month - 1 }
    onChangeMonth(prev.y, prev.m)
  }

  function handleNext() {
    const next = month === 11 ? { y: year + 1, m: 0 } : { y: year, m: month + 1 }
    onChangeMonth(next.y, next.m)
  }

  function dominantMood(dayEntries) {
    const counts = {}
    dayEntries.forEach((e) => (counts[e.mood] = (counts[e.mood] || 0) + 1))
    let best = dayEntries[0].mood
    let bestCount = 0
    Object.entries(counts).forEach(([mood, count]) => {
      if (count > bestCount) {
        best = Number(mood)
        bestCount = count
      }
    })
    return getMood(best)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={handlePrev}
          className="p-2 transition"
          style={{ color: PS.mauve }}
        >
          ◀
        </button>
        <h3 className="font-semibold" style={{ color: PS.plum }}>{monthLabel}</h3>
        <button
          onClick={handleNext}
          className="p-2 transition"
          style={{ color: PS.mauve }}
        >
          ▶
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs mb-1" style={{ color: PS.textMuted }}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} />

          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const dayEntries = entryMap[dateStr] || []
          const hasEntries = dayEntries.length > 0
          const mood = hasEntries ? dominantMood(dayEntries) : null

          return (
            <button
              key={dateStr}
              onClick={() => hasEntries && navigate(`/entry/${dayEntries[0].id}`)}
              className="aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all hover:scale-105 relative"
              style={{
                backgroundColor: mood ? mood.color : PS.pinkPale,
                color: mood ? mood.ring : PS.textMuted,
                cursor: hasEntries ? 'pointer' : 'default',
                border: `1px solid ${mood ? mood.accent + '30' : PS.border}`,
              }}
            >
              {day}
              {dayEntries.length > 1 && (
                <span
                  className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full text-[8px] font-bold flex items-center justify-center text-white"
                  style={{ backgroundColor: mood.ring }}
                >
                  {dayEntries.length}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

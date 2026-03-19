import { useMemo } from 'react'
import { getEntries } from '../lib/storage'
import { MOODS, getMood } from '../lib/constants'
import { PS } from '../lib/theme'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts'

export default function Stats({ isMobile }) {
  const entries = getEntries()

  const moodTrend = useMemo(() => {
    return [...entries].sort((a, b) => a.date.localeCompare(b.date)).slice(-30)
      .map((e) => ({ date: e.date.slice(5), mood: e.mood, color: getMood(e.mood).ring }))
  }, [entries])

  const activityFreq = useMemo(() => {
    const counts = {}
    entries.forEach((e) => { (e.activities || []).forEach((a) => { counts[a.name] = (counts[a.name] || 0) + 1 }) })
    return Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
  }, [entries])

  const moodActivity = useMemo(() => {
    const goodEntries = entries.filter((e) => e.mood >= 4)
    const counts = {}
    goodEntries.forEach((e) => { (e.activities || []).forEach((a) => { counts[a.name] = (counts[a.name] || 0) + 1 }) })
    return Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8)
  }, [entries])

  if (entries.length < 3) {
    return (
      <div style={{ padding: isMobile ? '24px 16px' : '32px 0' }}>
        <h1 className="text-xl font-bold mb-8" style={{ color: PS.navy }}>Insights</h1>
        <div className="text-center py-16" style={{ color: PS.textMuted }}>
          <p className="text-4xl mb-3">📊</p>
          <p className="font-medium">Not enough data yet</p>
          <p className="text-sm">Log at least 3 entries to see your insights!</p>
        </div>
      </div>
    )
  }

  const CustomDot = (props) => {
    const { cx, cy, payload } = props
    return <circle cx={cx} cy={cy} r={5} fill={payload.color} stroke="white" strokeWidth={2} />
  }

  const cardStyle = { background: PS.white, border: `1px solid ${PS.grayBorder}`, borderRadius: 20, padding: isMobile ? 16 : 20 }

  return (
    <div style={{ padding: isMobile ? '24px 16px' : '32px 0' }} className="space-y-6">
      <h1 className="text-xl font-bold" style={{ color: PS.navy }}>Insights</h1>

      <div style={cardStyle}>
        <h2 className="text-sm font-medium mb-3" style={{ color: PS.mauveAccent }}>Mood over time (last 30 days)</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={moodTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke={PS.grayBorder} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: PS.textMuted }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 10, fill: PS.textMuted }} tickLine={false} axisLine={false}
              tickFormatter={(v) => MOODS.find((m) => m.value === v)?.emoji || v} />
            <Tooltip formatter={(value) => { const m = getMood(value); return [`${m.emoji} ${m.label}`, 'Mood'] }}
              labelFormatter={(label) => `Date: ${label}`} />
            <Line type="monotone" dataKey="mood" stroke={PS.mauve} strokeWidth={2} dot={<CustomDot />} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={cardStyle}>
        <h2 className="text-sm font-medium mb-3" style={{ color: PS.mauveAccent }}>Top activities</h2>
        <ResponsiveContainer width="100%" height={Math.max(150, activityFreq.length * 32)}>
          <BarChart data={activityFreq} layout="vertical" margin={{ left: 60 }}>
            <XAxis type="number" tick={{ fontSize: 10, fill: PS.textMuted }} tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: PS.textBody }} tickLine={false} axisLine={false} width={55} />
            <Tooltip />
            <Bar dataKey="count" fill={PS.mauve} radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {moodActivity.length > 0 && (
        <div style={cardStyle}>
          <h2 className="text-sm font-medium mb-3" style={{ color: PS.mauveAccent }}>Activities when feeling Happy/Amazing</h2>
          <ResponsiveContainer width="100%" height={Math.max(150, moodActivity.length * 32)}>
            <BarChart data={moodActivity} layout="vertical" margin={{ left: 60 }}>
              <XAxis type="number" tick={{ fontSize: 10, fill: PS.textMuted }} tickLine={false} axisLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: PS.textBody }} tickLine={false} axisLine={false} width={55} />
              <Tooltip />
              <Bar dataKey="count" fill={PS.blueLight} radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

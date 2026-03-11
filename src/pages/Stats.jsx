import { useMemo } from 'react'
import { getEntries } from '../lib/storage'
import { MOODS, ACTIVITIES, getMood } from '../lib/constants'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts'

export default function Stats() {
  const entries = getEntries()

  const moodTrend = useMemo(() => {
    return [...entries]
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30)
      .map((e) => ({
        date: e.date.slice(5),
        mood: e.mood,
        color: getMood(e.mood).color,
      }))
  }, [entries])

  const activityFreq = useMemo(() => {
    const counts = {}
    entries.forEach((e) => {
      (e.activities || []).forEach((a) => { counts[a.name] = (counts[a.name] || 0) + 1 })
    })
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
  }, [entries])

  const moodActivity = useMemo(() => {
    const goodEntries = entries.filter((e) => e.mood >= 4)
    const counts = {}
    goodEntries.forEach((e) => {
      (e.activities || []).forEach((a) => { counts[a.name] = (counts[a.name] || 0) + 1 })
    })
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
  }, [entries])

  if (entries.length < 3) {
    return (
      <div className="px-4 py-6">
        <h1 className="text-xl font-bold text-slate-800 mb-8">Stats</h1>
        <div className="text-center py-16 text-slate-400">
          <p className="text-4xl mb-3">📊</p>
          <p className="font-medium">Not enough data yet</p>
          <p className="text-sm">Log at least 3 entries to see your stats!</p>
        </div>
      </div>
    )
  }

  const CustomDot = (props) => {
    const { cx, cy, payload } = props
    return <circle cx={cx} cy={cy} r={5} fill={payload.color} stroke="white" strokeWidth={2} />
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <h1 className="text-xl font-bold text-slate-800">Stats</h1>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-500 mb-3">Mood over time (last 30 days)</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={moodTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[1, 5]}
              ticks={[1, 2, 3, 4, 5]}
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => MOODS.find((m) => m.value === v)?.emoji || v}
            />
            <Tooltip
              formatter={(value) => {
                const m = getMood(value)
                return [`${m.emoji} ${m.label}`, 'Mood']
              }}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Line
              type="monotone"
              dataKey="mood"
              stroke="#14b8a6"
              strokeWidth={2}
              dot={<CustomDot />}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-500 mb-3">Top activities</h2>
        <ResponsiveContainer width="100%" height={Math.max(150, activityFreq.length * 32)}>
          <BarChart data={activityFreq} layout="vertical" margin={{ left: 60 }}>
            <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 12, fill: '#475569' }}
              tickLine={false}
              axisLine={false}
              width={55}
            />
            <Tooltip />
            <Bar dataKey="count" fill="#14b8a6" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {moodActivity.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500 mb-3">
            Activities when feeling Good/Great
          </h2>
          <ResponsiveContainer width="100%" height={Math.max(150, moodActivity.length * 32)}>
            <BarChart data={moodActivity} layout="vertical" margin={{ left: 60 }}>
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fontSize: 12, fill: '#475569' }}
                tickLine={false}
                axisLine={false}
                width={55}
              />
              <Tooltip />
              <Bar dataKey="count" fill="#22c55e" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

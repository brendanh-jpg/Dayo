const STORAGE_KEY = 'dayo-entries'
const CUSTOM_ACTIVITIES_KEY = 'dayo-custom-activities'

function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const entries = raw ? JSON.parse(raw) : []

    // Migrate old entry formats to new activities: [{ name, note }]
    let migrated = false
    entries.forEach((e) => {
      // Format 1: activity: string (previous single-activity format)
      if (typeof e.activity === 'string' && !Array.isArray(e.activities)) {
        e.activities = e.activity ? [{ name: e.activity, note: '' }] : []
        delete e.activity
        migrated = true
      }
      // Format 2: activity is null
      else if (e.activity === null && !Array.isArray(e.activities)) {
        e.activities = []
        delete e.activity
        migrated = true
      }
      // Format 3: activities is an array of strings (original format)
      else if (Array.isArray(e.activities) && e.activities.length > 0 && typeof e.activities[0] === 'string') {
        e.activities = e.activities.map((a) => ({ name: a, note: '' }))
        migrated = true
      }
      // Format 4: already correct [{ name, note }] — no action
      // Safety: ensure activities exists
      if (!Array.isArray(e.activities)) {
        e.activities = []
        migrated = true
      }
    })
    if (migrated) saveAll(entries)

    return entries
  } catch {
    return []
  }
}

function saveAll(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function getEntries() {
  return loadAll().sort((a, b) => {
    const d = b.date.localeCompare(a.date)
    if (d !== 0) return d
    return b.createdAt.localeCompare(a.createdAt)
  })
}

export function getEntriesByDate(date) {
  return loadAll()
    .filter((e) => e.date === date)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function getEntryById(id) {
  return loadAll().find((e) => e.id === id) || null
}

export function saveEntry({ date, mood, activities, note }) {
  const entries = loadAll()
  const now = new Date().toISOString()

  entries.push({
    id: crypto.randomUUID(),
    date,
    mood,
    activities: activities || [],
    note: note || '',
    createdAt: now,
    updatedAt: now,
  })

  saveAll(entries)
}

export function updateEntry(id, { mood, activities, note }) {
  const entries = loadAll()
  const entry = entries.find((e) => e.id === id)
  if (!entry) return

  entry.mood = mood
  entry.activities = activities || []
  entry.note = note || ''
  entry.updatedAt = new Date().toISOString()

  saveAll(entries)
}

export function deleteEntry(id) {
  const entries = loadAll().filter((e) => e.id !== id)
  saveAll(entries)
}

export function todayString() {
  return new Date().toISOString().slice(0, 10)
}

// Custom activities
export function getCustomActivities() {
  try {
    const raw = localStorage.getItem(CUSTOM_ACTIVITIES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveCustomActivity(name) {
  const customs = getCustomActivities()
  const trimmed = name.trim()
  if (!trimmed || customs.includes(trimmed)) return
  customs.push(trimmed)
  localStorage.setItem(CUSTOM_ACTIVITIES_KEY, JSON.stringify(customs))
}

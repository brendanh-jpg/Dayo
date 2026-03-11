export const MOODS = [
  { value: 1, emoji: '😢', label: 'Awful', color: '#ef4444' },
  { value: 2, emoji: '😕', label: 'Bad', color: '#f97316' },
  { value: 3, emoji: '😐', label: 'Meh', color: '#eab308' },
  { value: 4, emoji: '🙂', label: 'Good', color: '#14b8a6' },
  { value: 5, emoji: '😄', label: 'Great', color: '#22c55e' },
]

export const ACTIVITIES = [
  'Work', 'Exercise', 'Friends', 'Family', 'Sleep', 'Food',
  'Reading', 'Gaming', 'Nature', 'Creative', 'Stress', 'Self-care',
]

export const getMood = (value) => MOODS.find((m) => m.value === value)

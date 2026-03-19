export const MOODS = [
  { value: 5, emoji: '🤩', label: 'Amazing', color: '#FFF3CD', accent: '#F0AD4E', ring: '#E6A23C' },
  { value: 4, emoji: '😊', label: 'Happy', color: '#D4EDDA', accent: '#6BBF7B', ring: '#4CAF50' },
  { value: 3, emoji: '😐', label: 'Okay', color: '#D6EAF8', accent: '#5DADE2', ring: '#3498DB' },
  { value: 2, emoji: '😢', label: 'Sad', color: '#EDE4F3', accent: '#B794CF', ring: '#9B59B6' },
  { value: 1, emoji: '😠', label: 'Angry', color: '#FADBD8', accent: '#E74C6F', ring: '#E74C3C' },
]

export const ACTIVITIES = [
  'Work', 'Exercise', 'Friends', 'Family', 'Sleep', 'Food',
  'Reading', 'Gaming', 'Nature', 'Creative', 'Stress', 'Self-care',
]

export const TAGS = [
  { emoji: '😂', label: 'funny' },
  { emoji: '💛', label: 'grateful' },
  { emoji: '🌟', label: 'proud' },
  { emoji: '💔', label: 'tough' },
  { emoji: '🤗', label: 'loved' },
  { emoji: '💪', label: 'brave' },
  { emoji: '🎨', label: 'creative' },
  { emoji: '😴', label: 'tired' },
]

export const getMood = (value) => MOODS.find((m) => m.value === value)

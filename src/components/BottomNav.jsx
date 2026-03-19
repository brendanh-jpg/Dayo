import { NavLink } from 'react-router-dom'
import { PS } from '../lib/theme'

const tabs = [
  { to: '/', label: 'Journal', icon: '📝' },
  { to: '/history', label: 'History', icon: '📅' },
  { to: '/stats', label: 'Insights', icon: '📊' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-around"
      style={{
        background: `${PS.warmWhite}F2`,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: `1px solid ${PS.border}`,
        padding: '6px 0 env(safe-area-inset-bottom, 8px)',
      }}
    >
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className="flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-all"
          style={({ isActive }) => ({
            color: isActive ? PS.pink : PS.textMuted,
          })}
        >
          {({ isActive }) => (
            <>
              <span className="text-xl" style={{ opacity: isActive ? 1 : 0.45 }}>{tab.icon}</span>
              <span className="text-xs" style={{ fontWeight: isActive ? 600 : 400 }}>{tab.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

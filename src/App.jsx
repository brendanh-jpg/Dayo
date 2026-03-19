import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { PS } from './lib/theme'
import BottomNav from './components/BottomNav'
import Today from './pages/Today'
import History from './pages/History'
import EntryDetail from './pages/EntryDetail'
import Stats from './pages/Stats'
import Settings from './pages/Settings'

function Header({ isMobile }) {
  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between"
      style={{
        padding: isMobile ? '12px 16px' : '14px 40px',
        background: `${PS.warmWhite}E6`,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${PS.border}`,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-lg"
          style={{ background: `linear-gradient(135deg, ${PS.pink}, ${PS.plum})` }}
        >
          P
        </div>
        <span className="text-lg font-semibold" style={{ color: PS.plum, letterSpacing: '-0.3px' }}>
          PlaySpace{' '}
          <span className="font-normal" style={{ color: PS.mauve }}>Journal</span>
        </span>
      </div>

      {/* Desktop nav */}
      <div className="flex items-center gap-6">
        {!isMobile && (
          <nav className="flex gap-1">
            {[
              { to: '/', icon: '📝', label: 'Journal' },
              { to: '/history', icon: '📅', label: 'History' },
              { to: '/stats', icon: '📊', label: 'Insights' },
              { to: '/settings', icon: '⚙️', label: 'Settings' },
            ].map((tab) => (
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
                    <span className="text-xs font-medium">{tab.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        )}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-lg cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${PS.peach}, ${PS.pinkLight})`,
            border: `2px solid ${PS.border}`,
          }}
        >
          🧒
        </div>
      </div>
    </header>
  )
}

export default function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <BrowserRouter>
      <Header isMobile={isMobile} />
      <div
        className="mx-auto w-full flex-1"
        style={{
          maxWidth: isMobile ? 430 : 1120,
          padding: isMobile ? '0 0 80px' : '0 40px 40px',
        }}
      >
        <Routes>
          <Route path="/" element={<Today isMobile={isMobile} />} />
          <Route path="/history" element={<History isMobile={isMobile} />} />
          <Route path="/entry/:id" element={<EntryDetail isMobile={isMobile} />} />
          <Route path="/stats" element={<Stats isMobile={isMobile} />} />
          <Route path="/settings" element={<Settings isMobile={isMobile} />} />
        </Routes>
      </div>
      {isMobile && <BottomNav />}
    </BrowserRouter>
  )
}

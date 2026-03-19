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
        background: 'rgba(255,255,255,0.93)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${PS.grayBorder}`,
      }}
    >
      <div className="flex items-center gap-2.5">
        <div
          className="flex items-center gap-1"
        >
          <div className="flex gap-0.5">
            <div className="w-4 h-4 rounded-sm" style={{ background: PS.mauve }} />
            <div className="w-4 h-4 rounded-sm" style={{ background: PS.mauveLight }} />
          </div>
        </div>
        <span className="text-lg font-medium italic" style={{ color: PS.navyLight }}>
          PlaySpace
        </span>
        <span className="text-lg font-light" style={{ color: PS.textSecondary }}>
          Journal
        </span>
      </div>

      <div className="flex items-center gap-6">
        {!isMobile && (
          <nav className="flex gap-1">
            {[
              { to: '/', label: 'Journal' },
              { to: '/history', label: 'History' },
              { to: '/stats', label: 'Insights' },
              { to: '/settings', label: 'Settings' },
            ].map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.to === '/'}
                className="px-4 py-2 rounded-full text-sm transition-all"
                style={({ isActive }) => ({
                  color: isActive ? PS.white : PS.textSecondary,
                  background: isActive ? PS.mauve : 'transparent',
                  fontWeight: isActive ? 500 : 400,
                })}
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        )}
        <button
          className="text-sm font-medium px-5 py-2 rounded-full transition"
          style={{
            background: PS.mauve,
            color: PS.white,
          }}
        >
          Sign up
        </button>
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

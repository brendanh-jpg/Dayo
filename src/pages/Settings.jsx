import { PS } from '../lib/theme'

export default function Settings({ isMobile }) {
  return (
    <div style={{ padding: isMobile ? '24px 16px' : '32px 0' }} className="space-y-5">
      <h1 className="text-xl font-semibold" style={{ color: PS.plum }}>Settings</h1>
      <div
        className="rounded-2xl p-6 text-center"
        style={{ background: PS.warmWhite, border: `1.5px solid ${PS.border}` }}
      >
        <p className="text-4xl mb-3">⚙️</p>
        <p className="font-medium" style={{ color: PS.plum }}>Coming soon</p>
        <p className="text-sm" style={{ color: PS.textMuted }}>
          Settings will be available in a future update.
        </p>
      </div>
    </div>
  )
}

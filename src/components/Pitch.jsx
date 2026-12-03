import { motion } from 'framer-motion'
import { players, status, statusColor } from '../data'

// Animated pitch: each dot drifts like a player in training, with a heat blob under it.
const paths = [
  [[300, 190], [340, 150], [320, 230], [300, 190]],
  [[470, 120], [520, 170], [490, 90], [470, 120]],
  [[470, 270], [520, 230], [440, 300], [470, 270]],
  [[130, 190], [160, 140], [110, 240], [130, 190]],
  [[40, 190], [48, 175], [40, 205], [40, 190]],
  [[200, 290], [250, 310], [190, 250], [200, 290]],
]

export default function Pitch() {
  return (
    <svg viewBox="0 0 580 380" className="w-full h-auto drop-shadow-2xl" role="img" aria-label="Training pitch with live player load">
      <defs>
        {Object.entries(statusColor).map(([k, c]) => (
          <radialGradient id={`h-${k}`} key={k}>
            <stop offset="0%" stopColor={c} stopOpacity="0.75" />
            <stop offset="100%" stopColor={c} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      <rect width="580" height="380" rx="22" fill="#1D5A43" />
      {[...Array(8)].map((_, i) => (
        <rect key={i} x={i * 72.5} width="72.5" height="380" fill={i % 2 ? '#1A5340' : 'transparent'} />
      ))}
      <g fill="none" stroke="#EEF2EA" strokeOpacity="0.8" strokeWidth="2">
        <rect x="20" y="20" width="540" height="340" rx="4" />
        <line x1="290" y1="20" x2="290" y2="360" />
        <circle cx="290" cy="190" r="48" />
        <rect x="20" y="105" width="82" height="170" />
        <rect x="478" y="105" width="82" height="170" />
        <rect x="20" y="148" width="30" height="84" />
        <rect x="530" y="148" width="30" height="84" />
      </g>
      {players.map((p, i) => {
        const s = status(p.readiness)
        const pts = paths[i]
        const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1])
        return (
          <motion.g key={p.id}
            animate={{ x: xs, y: ys }}
            transition={{ duration: 9 + i * 1.3, repeat: Infinity, ease: 'easeInOut' }}>
            <circle r="46" fill={`url(#h-${s})`} />
            <circle r="9" fill="#EEF2EA" stroke={statusColor[s]} strokeWidth="4" />
          </motion.g>
        )
      })}
    </svg>
  )
}

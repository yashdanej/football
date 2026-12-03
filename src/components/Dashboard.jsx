import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Moon, HeartPulse, Zap, Activity } from 'lucide-react'
import { players, status, statusColor } from '../data'
import { useI18n } from '../i18n'

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function Ring({ value, color }) {
  const r = 52, c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 130 130" className="w-36 h-36 -rotate-90" aria-hidden>
      <circle cx="65" cy="65" r={r} fill="none" stroke="#12372A" strokeOpacity=".1" strokeWidth="12" />
      <motion.circle cx="65" cy="65" r={r} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
        strokeDasharray={c} initial={false} animate={{ strokeDashoffset: c * (1 - value / 100) }}
        transition={{ type: 'spring', stiffness: 60, damping: 14 }} />
    </svg>
  )
}

export default function Dashboard() {
  const { t } = useI18n()
  const [sel, setSel] = useState(players[1])
  const s = status(sel.readiness)
  const data = days.map((d, i) => ({ d, load: sel.load[i], rec: sel.rec[i] }))
  const metrics = [
    { icon: HeartPulse, label: t('hrv'), v: `${sel.hrv} ms`, pct: sel.hrv },
    { icon: Moon, label: t('sleep'), v: `${sel.sleep} h`, pct: (sel.sleep / 9) * 100 },
    { icon: Zap, label: t('sprint'), v: `${sel.sprint} m`, pct: Math.min(100, (sel.sprint / 1000) * 100) },
    { icon: Activity, label: t('sore'), v: `${sel.sore}/10`, pct: sel.sore * 10 },
  ]

  return (
    <section id="squad" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl md:text-4xl font-extrabold text-pitch">{t('squad')}</h2>
      <p className="mt-2 text-ink/70">{t('squad_sub')}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        <ul className="rounded-3xl bg-white p-3 shadow-sm ring-1 ring-pitch/10">
          {players.map((p) => {
            const st = status(p.readiness)
            const active = sel.id === p.id
            return (
              <li key={p.id}>
                <button onClick={() => setSel(p)} aria-pressed={active}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-start transition-colors ${active ? 'bg-pitch text-chalk' : 'hover:bg-chalk'}`}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-chalk font-display text-sm font-bold text-pitch">{p.pos}</span>
                  <span className="flex-1">
                    <span className="block font-medium">{p.name}</span>
                    <span className={`text-xs ${active ? 'text-chalk/70' : 'text-ink/60'}`}>{t('st_' + st)}</span>
                  </span>
                  <span className="font-display text-xl font-bold" style={{ color: active ? '#EEF2EA' : statusColor[st] }}>{p.readiness}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <AnimatePresence mode="wait">
          <motion.div key={sel.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-pitch/10">
            <div className="flex flex-wrap items-center gap-6">
              <div className="relative">
                <Ring value={sel.readiness} color={statusColor[s]} />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="font-display text-4xl font-extrabold text-pitch">{sel.readiness}</div>
                    <div className="text-xs text-ink/60">{t('ready')}</div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-pitch">{sel.name}</h3>
                <span className="mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium text-white" style={{ background: statusColor[s] }}>{t('st_' + s)}</span>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-2xl bg-chalk p-4">
                  <div className="flex items-center justify-between text-sm text-ink/70">
                    <span className="flex items-center gap-2"><m.icon size={16} />{m.label}</span>
                    <span className="font-bold text-ink">{m.v}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-pitch/10">
                    <motion.div className="h-full rounded-full bg-pitch" initial={false} animate={{ width: `${m.pct}%` }} transition={{ type: 'spring', stiffness: 70, damping: 16 }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-ink/70">{t('week')}</span>
                <span className="flex gap-4">
                  <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-heat" />{t('load')}</span>
                  <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-cool" />{t('recovery')}</span>
                </span>
              </div>
              <div className="h-56" dir="ltr">
                <ResponsiveContainer>
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F26B38" stopOpacity=".35" /><stop offset="1" stopColor="#F26B38" stopOpacity="0" /></linearGradient>
                      <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B82C4" stopOpacity=".35" /><stop offset="1" stopColor="#3B82C4" stopOpacity="0" /></linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="#12372A" strokeOpacity=".08" />
                    <XAxis dataKey="d" tickLine={false} axisLine={false} />
                    <YAxis hide domain={[0, 650]} />
                    <Tooltip />
                    <Area type="monotone" dataKey="load" stroke="#F26B38" strokeWidth={3} fill="url(#gl)" name={t('load')} />
                    <Area type="monotone" dataKey="rec" stroke="#3B82C4" strokeWidth={3} fill="url(#gr)" name={t('recovery')} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

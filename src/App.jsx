import { motion } from 'framer-motion'
import { Gauge, BedDouble, UserRoundSearch, Globe, ArrowRight } from 'lucide-react'
import Pitch from './components/Pitch'
import Dashboard from './components/Dashboard'
import { LANGS, useI18n } from './i18n'

function Nav() {
  const { t, lang, setLang } = useI18n()
  return (
    <header className="sticky top-0 z-20 border-b border-pitch/10 bg-chalk/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <a href="#" className="font-display text-xl font-extrabold text-pitch">PitchLab</a>
        <nav className="ms-6 hidden gap-6 text-sm md:flex">
          <a href="#squad" className="hover:text-heat">{t('nav_dash')}</a>
          <a href="#features" className="hover:text-heat">{t('nav_feat')}</a>
        </nav>
        <div className="ms-auto flex items-center gap-3">
          <label className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-pitch/15">
            <Globe size={16} aria-hidden />
            <span className="sr-only">Language</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent outline-none">
              {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </label>
          <a href="#contact" className="hidden rounded-full bg-pitch px-4 py-2 text-sm font-medium text-chalk transition hover:bg-pitch-light sm:block">{t('nav_demo')}</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const { t } = useI18n()
  return (
    <section className="relative overflow-hidden bg-pitch text-chalk">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.1fr] md:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">{t('h1')}</h1>
          <p className="mt-5 max-w-md text-lg text-chalk/80">{t('sub')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#squad" className="inline-flex items-center gap-2 rounded-full bg-heat px-6 py-3 font-medium text-white transition hover:brightness-110">
              {t('cta1')}<ArrowRight size={18} className="rtl:rotate-180" />
            </a>
            <a href="#features" className="rounded-full px-6 py-3 font-medium ring-1 ring-chalk/40 transition hover:bg-chalk/10">{t('cta2')}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="mb-3 flex items-center gap-2 text-sm text-chalk/80">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-heat opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-heat" /></span>
            {t('live')}
          </div>
          <Pitch />
        </motion.div>
      </div>
    </section>
  )
}

function Features() {
  const { t } = useI18n()
  const items = [
    { i: Gauge, t: 'f1t', d: 'f1d' },
    { i: BedDouble, t: 'f2t', d: 'f2d' },
    { i: UserRoundSearch, t: 'f3t', d: 'f3d' },
  ]
  return (
    <section id="features" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-xl font-display text-3xl font-extrabold text-pitch md:text-4xl">{t('f_title')}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((f) => (
            <div key={f.t}>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-pitch text-chalk"><f.i size={22} /></div>
              <h3 className="mt-4 font-display text-xl font-bold text-pitch">{t(f.t)}</h3>
              <p className="mt-2 text-ink/70">{t(f.d)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cta() {
  const { t } = useI18n()
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <div className="rounded-[2rem] bg-heat p-10 text-white md:p-14">
        <h2 className="max-w-lg font-display text-3xl font-extrabold md:text-4xl">{t('cta_t')}</h2>
        <p className="mt-3 max-w-md text-white/90">{t('cta_d')}</p>
        <a href="https://www.linkedin.com" className="mt-6 inline-block rounded-full bg-pitch px-6 py-3 font-medium text-chalk transition hover:bg-pitch-dark">{t('cta_b')}</a>
      </div>
    </section>
  )
}

export default function App() {
  const { t } = useI18n()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Dashboard />
        <Features />
        <Cta />
      </main>
      <footer className="border-t border-pitch/10 py-8 text-center text-sm text-ink/60">PitchLab · {t('foot')}</footer>
    </>
  )
}

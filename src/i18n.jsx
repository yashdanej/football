import { createContext, useContext, useEffect, useState } from 'react'

export const LANGS = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'pt', label: 'Português', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
]

const dict = {
  en: {
    nav_dash: 'Squad', nav_feat: 'Features', nav_demo: 'Request demo',
    h1: 'Know who is ready before kick-off.', sub: 'Track every player’s load, sleep and recovery in one live view, and make selection and training calls with data your medical staff trust.',
    cta1: 'See the squad view', cta2: 'How it works',
    live: 'Live training session',
    squad: 'Squad readiness', squad_sub: 'Select a player to see their week.',
    ready: 'Readiness', load: 'Training load', recovery: 'Recovery', week: 'Last 7 days',
    hrv: 'Heart rate variability', sleep: 'Sleep', sprint: 'Sprint distance', sore: 'Muscle soreness',
    st_go: 'Ready', st_watch: 'Monitor', st_rest: 'Rest',
    f_title: 'Built for the people who keep players on the pitch',
    f1t: 'Load monitoring', f1d: 'GPS and wearable data merged into one daily load score per player.',
    f2t: 'Recovery tracking', f2d: 'Sleep, HRV and soreness checks show who needs rest before it becomes an injury.',
    f3t: 'Physical profiles', f3d: 'Compare sprint, strength and fatigue trends across a season.',
    cta_t: 'Bring PitchLab to your club', cta_d: 'We are onboarding clubs and academies. Tell us about your squad.', cta_b: 'Contact us',
    foot: 'Player performance, recovery and physical monitoring.',
  },
  es: {
    nav_dash: 'Plantilla', nav_feat: 'Funciones', nav_demo: 'Solicitar demo',
    h1: 'Sabe quién está listo antes del pitido inicial.', sub: 'Sigue la carga, el sueño y la recuperación de cada jugador en una vista en vivo y decide con datos en los que confía tu cuerpo médico.',
    cta1: 'Ver la plantilla', cta2: 'Cómo funciona',
    live: 'Sesión de entrenamiento en vivo',
    squad: 'Estado de la plantilla', squad_sub: 'Elige un jugador para ver su semana.',
    ready: 'Disponibilidad', load: 'Carga de entrenamiento', recovery: 'Recuperación', week: 'Últimos 7 días',
    hrv: 'Variabilidad cardíaca', sleep: 'Sueño', sprint: 'Distancia en sprint', sore: 'Dolor muscular',
    st_go: 'Listo', st_watch: 'Vigilar', st_rest: 'Descanso',
    f_title: 'Hecho para quienes mantienen a los jugadores en el campo',
    f1t: 'Control de carga', f1d: 'Datos de GPS y dispositivos en una puntuación diaria de carga por jugador.',
    f2t: 'Seguimiento de recuperación', f2d: 'Sueño, VFC y dolor muestran quién necesita descanso antes de lesionarse.',
    f3t: 'Perfiles físicos', f3d: 'Compara sprint, fuerza y fatiga durante toda la temporada.',
    cta_t: 'Lleva PitchLab a tu club', cta_d: 'Estamos incorporando clubes y academias. Cuéntanos sobre tu plantilla.', cta_b: 'Contáctanos',
    foot: 'Rendimiento, recuperación y control físico de jugadores.',
  },
  fr: {
    nav_dash: 'Effectif', nav_feat: 'Fonctions', nav_demo: 'Demander une démo',
    h1: 'Sachez qui est prêt avant le coup d’envoi.', sub: 'Suivez la charge, le sommeil et la récupération de chaque joueur dans une vue en direct et décidez avec des données fiables.',
    cta1: 'Voir l’effectif', cta2: 'Comment ça marche',
    live: 'Séance d’entraînement en direct',
    squad: 'Forme de l’effectif', squad_sub: 'Choisissez un joueur pour voir sa semaine.',
    ready: 'Disponibilité', load: 'Charge d’entraînement', recovery: 'Récupération', week: '7 derniers jours',
    hrv: 'Variabilité cardiaque', sleep: 'Sommeil', sprint: 'Distance en sprint', sore: 'Courbatures',
    st_go: 'Prêt', st_watch: 'À surveiller', st_rest: 'Repos',
    f_title: 'Conçu pour ceux qui gardent les joueurs sur le terrain',
    f1t: 'Suivi de la charge', f1d: 'Données GPS et capteurs réunies en un score de charge quotidien.',
    f2t: 'Suivi de la récupération', f2d: 'Sommeil, VFC et courbatures montrent qui doit se reposer avant la blessure.',
    f3t: 'Profils physiques', f3d: 'Comparez sprint, force et fatigue tout au long de la saison.',
    cta_t: 'Amenez PitchLab dans votre club', cta_d: 'Nous accueillons clubs et académies. Parlez-nous de votre effectif.', cta_b: 'Nous contacter',
    foot: 'Performance, récupération et suivi physique des joueurs.',
  },
  pt: {
    nav_dash: 'Elenco', nav_feat: 'Recursos', nav_demo: 'Pedir demo',
    h1: 'Saiba quem está pronto antes do apito inicial.', sub: 'Acompanhe carga, sono e recuperação de cada jogador numa vista ao vivo e decida com dados em que a equipa médica confia.',
    cta1: 'Ver o elenco', cta2: 'Como funciona',
    live: 'Treino ao vivo',
    squad: 'Prontidão do elenco', squad_sub: 'Escolha um jogador para ver a semana dele.',
    ready: 'Prontidão', load: 'Carga de treino', recovery: 'Recuperação', week: 'Últimos 7 dias',
    hrv: 'Variabilidade cardíaca', sleep: 'Sono', sprint: 'Distância em sprint', sore: 'Dor muscular',
    st_go: 'Pronto', st_watch: 'Monitorar', st_rest: 'Descanso',
    f_title: 'Feito para quem mantém os jogadores em campo',
    f1t: 'Controle de carga', f1d: 'Dados de GPS e wearables em uma pontuação diária de carga por jogador.',
    f2t: 'Acompanhamento da recuperação', f2d: 'Sono, VFC e dor mostram quem precisa descansar antes da lesão.',
    f3t: 'Perfis físicos', f3d: 'Compare sprint, força e fadiga ao longo da temporada.',
    cta_t: 'Leve o PitchLab ao seu clube', cta_d: 'Estamos recebendo clubes e academias. Fale sobre o seu elenco.', cta_b: 'Fale conosco',
    foot: 'Desempenho, recuperação e monitoramento físico de jogadores.',
  },
  de: {
    nav_dash: 'Kader', nav_feat: 'Funktionen', nav_demo: 'Demo anfragen',
    h1: 'Wissen, wer vor dem Anpfiff bereit ist.', sub: 'Belastung, Schlaf und Erholung jedes Spielers in einer Live-Ansicht – für Entscheidungen auf Basis von Daten, denen Ihr Medizinteam vertraut.',
    cta1: 'Kader ansehen', cta2: 'So funktioniert es',
    live: 'Live-Training',
    squad: 'Kader-Bereitschaft', squad_sub: 'Spieler wählen, um seine Woche zu sehen.',
    ready: 'Bereitschaft', load: 'Trainingsbelastung', recovery: 'Erholung', week: 'Letzte 7 Tage',
    hrv: 'Herzratenvariabilität', sleep: 'Schlaf', sprint: 'Sprintdistanz', sore: 'Muskelkater',
    st_go: 'Bereit', st_watch: 'Beobachten', st_rest: 'Pause',
    f_title: 'Gebaut für alle, die Spieler auf dem Platz halten',
    f1t: 'Belastungssteuerung', f1d: 'GPS- und Wearable-Daten als ein tägliches Belastungsscore pro Spieler.',
    f2t: 'Erholungs-Tracking', f2d: 'Schlaf, HRV und Muskelkater zeigen, wer Ruhe braucht, bevor es zur Verletzung kommt.',
    f3t: 'Physische Profile', f3d: 'Sprint-, Kraft- und Ermüdungstrends über die ganze Saison vergleichen.',
    cta_t: 'PitchLab für Ihren Verein', cta_d: 'Wir nehmen Vereine und Akademien auf. Erzählen Sie uns von Ihrem Kader.', cta_b: 'Kontakt',
    foot: 'Leistung, Erholung und körperliches Monitoring für Spieler.',
  },
  ar: {
    nav_dash: 'التشكيلة', nav_feat: 'المزايا', nav_demo: 'اطلب عرضاً',
    h1: 'اعرف من هو جاهز قبل صافرة البداية.', sub: 'تابع حمل التدريب والنوم والتعافي لكل لاعب في عرض مباشر واحد، واتخذ قراراتك ببيانات يثق بها طاقمك الطبي.',
    cta1: 'عرض التشكيلة', cta2: 'كيف يعمل',
    live: 'حصة تدريب مباشرة',
    squad: 'جاهزية التشكيلة', squad_sub: 'اختر لاعباً لعرض أسبوعه.',
    ready: 'الجاهزية', load: 'حمل التدريب', recovery: 'التعافي', week: 'آخر 7 أيام',
    hrv: 'تغير معدل ضربات القلب', sleep: 'النوم', sprint: 'مسافة العدو', sore: 'ألم العضلات',
    st_go: 'جاهز', st_watch: 'مراقبة', st_rest: 'راحة',
    f_title: 'مصمم لمن يُبقون اللاعبين في الملعب',
    f1t: 'مراقبة الحمل', f1d: 'بيانات GPS والأجهزة القابلة للارتداء في درجة حمل يومية لكل لاعب.',
    f2t: 'تتبع التعافي', f2d: 'النوم وتغير ضربات القلب وألم العضلات تكشف من يحتاج إلى راحة قبل الإصابة.',
    f3t: 'الملفات البدنية', f3d: 'قارن اتجاهات العدو والقوة والإجهاد على مدار الموسم.',
    cta_t: 'أحضر PitchLab إلى ناديك', cta_d: 'نستقبل الأندية والأكاديميات. حدثنا عن فريقك.', cta_b: 'تواصل معنا',
    foot: 'الأداء والتعافي والمراقبة البدنية للاعبين.',
  },
}

const Ctx = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || (navigator.language || 'en').slice(0, 2) } catch { return 'en' }
  })
  const current = LANGS.find((l) => l.code === lang) || LANGS[0]

  useEffect(() => {
    document.documentElement.lang = current.code
    document.documentElement.dir = current.dir
    try { localStorage.setItem('lang', current.code) } catch {}
  }, [current])

  const t = (k) => dict[current.code]?.[k] ?? dict.en[k] ?? k
  return <Ctx.Provider value={{ lang: current.code, setLang, t }}>{children}</Ctx.Provider>
}

export const useI18n = () => useContext(Ctx)

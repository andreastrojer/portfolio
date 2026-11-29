import { useEffect, useRef } from 'react'
import { ICON_NAMES, ICON_PATHS } from './icons'
import './print.css'

// Startseite ab „Über mich“ im Design von Print-Portfolio und Lebenslauf:
// große Geist-Black-Versalien, Deep Twilight / Platinum, weiche blaue Farbverläufe, echte Tool-Logos.
// Ersetzt die Framer-Bereiche „About Section“ und „Service Section“ (in index.css ausgeblendet).

const CV = '/Lebenslauf_Andreas_Trojer.pdf?v=20261113'
const LINKEDIN = 'https://www.linkedin.com/in/andreas-trojer-7981a0377/'

const STATS: [string, string][] = [
  ['17', 'Wochen Praxis'],
  ['03', 'Unternehmen'],
  ['180', 'Stunden Diplomarbeit'],
  ['05', 'Kompetenzfelder'],
]

const FIELDS = ['Web-App Development', 'Web Design', 'Printmedien', 'Branding', 'Product Design']

const SKILLS: [string, string[]][] = [
  ['Design', ['figma', 'id', 'ai', 'ps', 'xd', 'blender']],
  ['Code', ['typescript', 'react', 'nextdotjs', 'tailwindcss', 'nodedotjs', 'laravel']],
  ['Daten & Betrieb', ['postgresql', 'prisma', 'sanity', 'supabase', 'docker', 'vercel']],
]
const MORE = ['html5', 'css', 'javascript', 'git', 'github', 'gitlab', 'qb', 'pa', 'll']

type Entry = { date: string; dur?: string; org: string; role: string; text: string; now?: boolean }
const SCHOOL: Entry[] = [
  {
    date: '09/2022 – heute', dur: 'Matura 06/2027', org: 'HTBLuVA Villach', role: 'IT-Medientechnik', now: true,
    text: 'Ausbildung im Bereich Informationstechnologie und Medientechnik mit Webentwicklung, Datenbanken, Netzwerktechnik, Mediengestaltung, Programmierung und praktischen Projektarbeiten.',
  },
  {
    date: '09/2018 – 07/2022', dur: '4 Jahre', org: 'BRG Spittal an der Drau', role: 'Informatik',
    text: 'Erste Grundlagen der Informatik durch einfache Programmieraufgaben. Dazu Office-Programme wie Word, Excel und PowerPoint sowie wichtige theoretische Grundlagen der Informationstechnologie.',
  },
]
const WORK: Entry[] = [
  {
    date: '07/2026', dur: '4 Wochen', org: 'Conversio Energie GmbH', role: 'Webentwicklung · Praktikum und Diplomarbeit',
    text: 'Realisierung einer CMS-basierten, tabletoptimierten Web-App für Außendienst und Kunden mit Fokus auf Systemarchitektur, Frontend, B2B/B2C-Berechnungslogik, Microsoft-Anbindungen und Deployment.',
  },
  {
    date: '06–08/2025', dur: '8 Wochen', org: 'LAM Research GmbH', role: 'IT-Learning Support · Ferialpraktikum',
    text: 'Unterstützung im IT-Learning Support mit Fokus auf Quickbase, digitale Arbeitsoberflächen und die Verbesserung interner Abläufe im Unternehmen.',
  },
  {
    date: '08/2024', dur: '4 Wochen', org: 'Lindner Recyclingtech GmbH', role: 'IT-Management · Ferialpraktikum',
    text: 'Mitarbeit im IT-Management mit Schwerpunkt auf ERP-Systemen, Datenbankinformationen und der Anpassung von Rechnungsvorlagen.',
  },
]

function Tool({ id }: { id: string }) {
  // ohne eigenes Logo: Kürzel im abgerundeten Kästchen (wie die Adobe-Programme)
  const adobe: Record<string, string> = { id: 'Id', ai: 'Ai', ps: 'Ps', xd: 'Xd', qb: 'Qb', pa: 'pA', ll: 'LL' }
  return (
    <li className="pd-tool">
      {adobe[id] ? (
        <span className="pd-tool__adobe" aria-hidden="true">{adobe[id]}</span>
      ) : (
        <svg className="pd-tool__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d={ICON_PATHS[id]} fill="currentColor" />
        </svg>
      )}
      <span className="pd-tool__name">{ICON_NAMES[id]}</span>
    </li>
  )
}

function Timeline({ title, items }: { title: string; items: Entry[] }) {
  return (
    <div className="pd-path__col">
      <h3 className="pd-path__title">{title}</h3>
      {items.map((e) => (
        <article key={e.org} className="pd-entry pd-reveal">
          <div className="pd-entry__date">
            <span>{e.date}</span>
            {e.dur && <small>{e.now ? <i className="pd-dot" /> : null}{e.dur}</small>}
          </div>
          <div>
            <h4 className="pd-entry__org">{e.org}</h4>
            <p className="pd-kicker">{e.role}</p>
            <p className="pd-entry__text">{e.text}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="pd-link__arrow">
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export default function AboutPrint() {
  const root = useRef<HTMLDivElement>(null)

  // Inhalte beim Hineinscrollen weich einblenden
  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>('.pd-reveal') ?? []
    const io = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={root} className="pd">
      {/* ───────── Über mich · dunkel ───────── */}
      <section id="ueber-mich" className="pd-sec pd-sec--light pd-about">
        <div className="pd-glow pd-glow--about" aria-hidden="true" />
        <div className="pd-about__grid">
          <div className="pd-about__text">
            <h2 className="pd-big pd-big--fit pd-reveal">
              <span>Hallo,</span>
              <span>ich bin</span>
              <span>Andreas.</span>
            </h2>
            <p className="pd-lead pd-reveal">
              Ich bin Andreas Trojer und besuche die 5. Klasse der IT-Medientechnik an der HTL Villach. Im Frontend und
              Backend entwickle ich Websites und Apps, außerdem gestalte ich Web- und Printmedien.
            </p>
            <p className="pd-body pd-reveal">
              Dabei verbinde ich klare Gestaltung mit sauberer technischer Umsetzung und entwickle aus Ideen
              funktionierende digitale Erlebnisse. Wichtig sind mir verständliche Strukturen und durchdachte Details.
            </p>
            <div className="pd-links pd-reveal">
              <a className="pd-link" href={LINKEDIN} target="_blank" rel="noopener">
                Mein LinkedIn <Arrow />
              </a>
              <a className="pd-link" href={CV} target="_blank" rel="noopener">
                Lebenslauf herunterladen <Arrow />
              </a>
            </div>
          </div>
          {/* Ausweis wie im Lebenslauf: Kunststoffhülle, Foto, dunkles Logo, Band in Website-Grau */}
          <div className="pd-about__badge" aria-hidden="true">
            <div className="pd-badge">
              <img className="pd-badge__img" src="/badge-print.webp" alt="" width={600} height={1547} loading="lazy" decoding="async" />
              <img className="pd-badge__logo" src="/assets-framerusercontent-com/images/GadI9ksKKOv5ey1vOcTIFlGaj0.svg" alt="" />
            </div>
          </div>
        </div>
        <ul className="pd-stats">
          {STATS.map(([n, l]) => (
            <li key={l} className="pd-reveal">
              <strong>{n}</strong>
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Kompetenzfelder · Laufband in Deep Twilight ───────── */}
      <section className="pd-marquee" aria-label="Kompetenzfelder">
        <h2 className="pd-sr">Kompetenzfelder: {FIELDS.join(', ')}</h2>
        <div className="pd-marquee__track" aria-hidden="true">
          {[0, 1].map((h) => (
            <span key={h} className="pd-marquee__half">
              {[...FIELDS, ...FIELDS].map((w, i) => (
                <span key={i} className="pd-marquee__item">
                  {w}
                  <svg className="pd-marquee__star" viewBox="0 0 24 24">
                    <path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0z" fill="currentColor" />
                  </svg>
                </span>
              ))}
            </span>
          ))}
        </div>
      </section>

      {/* ───────── Können · dunkel, echte Logos ───────── */}
      <section className="pd-sec pd-sec--light pd-skills">
        <div className="pd-glow pd-glow--skills" aria-hidden="true" />
        <h2 className="pd-big pd-reveal">Können</h2>
        <div className="pd-skills__grid">
          {SKILLS.map(([k, ids]) => (
            <div key={k} className="pd-reveal">
              <p className="pd-kicker">{k}</p>
              <ul className="pd-tools">
                {ids.map((id) => (
                  <Tool key={id} id={id} />
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pd-skills__more pd-reveal">
          <p className="pd-kicker">Außerdem</p>
          <ul className="pd-tools pd-tools--row">
            {MORE.map((id) => (
              <Tool key={id} id={id} />
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Werdegang · hell ───────── */}
      <section className="pd-sec pd-sec--light pd-path">
        <div className="pd-glow pd-glow--path" aria-hidden="true" />
        <h2 className="pd-big pd-reveal">Werdegang</h2>
        <div className="pd-path__grid">
          <Timeline title="Ausbildung" items={SCHOOL} />
          <Timeline title="Praxis" items={WORK} />
        </div>
      </section>
    </div>
  )
}

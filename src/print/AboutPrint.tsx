import { useEffect, useRef, useState } from 'react'
import LanyardBadge from '../framer/lanyard-badge'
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

const FIELDS = ['Web-App', 'Development', 'Web Design', 'Printmedien', 'Branding', 'Product', 'Design']

const SKILLS: [string, string[]][] = [
  ['Design', ['figma', 'id', 'ai', 'ps', 'xd', 'blender']],
  ['Code', ['typescript', 'react', 'nextdotjs', 'tailwindcss', 'nodedotjs', 'laravel']],
  ['Daten & Betrieb', ['postgresql', 'prisma', 'sanity', 'supabase', 'docker', 'vercel']],
]
const MORE: [string, string][] = [
  ['Außerdem', 'HTML · CSS · JavaScript · Git · GitLab · Quickbase · proALPHA · List & Label'],
  ['Stärken', 'Teamfähigkeit · Selbstständigkeit · Genauigkeit'],
  ['Interessen', 'Tennis · Formel 1 · Gym · Laufen'],
]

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
  const adobe: Record<string, string> = { id: 'Id', ai: 'Ai', ps: 'Ps', xd: 'Xd' }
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
  // Ausweis am Handy etwas kleiner (wie in Framer: 260 statt 300)
  const [cardW] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 810 ? 240 : 300))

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
      <section id="ueber-mich" className="pd-sec pd-sec--dark pd-about">
        <div className="pd-glow pd-glow--about" aria-hidden="true" />
        <div className="pd-head">
          <span>Über mich</span>
          <span>Andreas Trojer</span>
        </div>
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
          <div className="pd-about__badge">
            <LanyardBadge
              cardWidth={cardW}
              content={{
                attendeeName: 'Andreas Trojer', backText: '', barcodeValue: 'AT2026HTL0005', eventDate: '', eventName: '',
                strapText: '', ticketNumber: 'A-9871', ticketType: 'IT-Medientechnik',
              }}
              foil gloss motion
              height="100%"
              width="100%"
              ink="rgb(228, 231, 237)"
              logo={{ src: '/assets-framerusercontent-com/images/GadI9ksKKOv5ey1vOcTIFlGaj0.svg', alt: '' }}
              logoColor="rgba(0, 0, 0, 0)"
              logoSize={130}
              metaFont={{ fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: '22px', fontStyle: 'normal', fontWeight: 400, letterSpacing: '0.01em', lineHeight: '1.2em' }}
              nameFont={{ fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: '108px', fontStyle: 'normal', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: '1em' }}
              numberFont={{ fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: '48px', fontStyle: 'normal', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: '1em' }}
              paper="rgb(16, 27, 33)"
              strapColor="rgb(150, 157, 170)"
              strapInk="rgb(228, 231, 237)"
              style={{ width: '100%', height: '100%' }}
            />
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

      {/* ───────── Kompetenzfelder · hell, Wortliste mit Farbverlauf ───────── */}
      <section className="pd-sec pd-sec--light pd-fields">
        <div className="pd-glow pd-glow--fields" aria-hidden="true" />
        <div className="pd-head">
          <span>Kompetenzfelder</span>
          <span>05</span>
        </div>
        <h2 className="pd-fields__list pd-reveal">
          {FIELDS.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </h2>
        <p className="pd-lead pd-fields__claim pd-reveal">Fünf Felder, ein Anspruch: Gestaltung, die sich sauber umsetzen lässt.</p>
      </section>

      {/* ───────── Können · dunkel, echte Logos ───────── */}
      <section className="pd-sec pd-sec--dark pd-skills">
        <div className="pd-glow pd-glow--skills" aria-hidden="true" />
        <div className="pd-head">
          <span>Programmskills</span>
          <span>Werkzeuge</span>
        </div>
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
        <div className="pd-skills__more">
          {MORE.map(([k, v]) => (
            <div key={k} className="pd-reveal">
              <p className="pd-kicker">{k}</p>
              <p className="pd-body">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Werdegang · hell ───────── */}
      <section className="pd-sec pd-sec--light pd-path">
        <div className="pd-glow pd-glow--path" aria-hidden="true" />
        <div className="pd-head">
          <span>Werdegang</span>
          <span>2018 – 2027</span>
        </div>
        <h2 className="pd-big pd-reveal">Werdegang</h2>
        <div className="pd-path__grid">
          <Timeline title="Ausbildung" items={SCHOOL} />
          <Timeline title="Praxis" items={WORK} />
        </div>
      </section>
    </div>
  )
}

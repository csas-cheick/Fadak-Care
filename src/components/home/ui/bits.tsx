import { ArrowUpRight, Check, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '@/data/site'

export const CheckList = ({ items, round = false }: { items: string[]; round?: boolean }) => (
  <ul className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex items-center gap-3 font-medium text-navy">
        <span className={`shrink-0 text-brand-ink ${round ? 'grid size-9 place-items-center rounded-full bg-white shadow-card' : ''}`}><Check size={18} strokeWidth={3} /></span>
        {item}
      </li>
    ))}
  </ul>
)

export const PhoneLink = () => (
  <a href={site.phoneHref} className="flex items-center gap-3.5 text-navy hover:text-brand-ink">
    <PhoneCall size={30} strokeWidth={1.5} className="text-brand-ink" />
    <span className="leading-snug"><span className="block text-sm text-body">Une question ?</span><b className="font-semibold whitespace-nowrap">{site.phone}</b></span>
  </a>
)

/** Bouton rond posé dans un coin découpé. `cut` est la couleur derrière la carte. */
export function CornerLink({ to, label, cut }: { to: string; label: string; cut: string }) {
  const inverse = (position: string) => ({ width: 24, height: 24, background: `radial-gradient(circle at ${position}, transparent 23.5px, ${cut} 24px)` })
  return (
    <span className="absolute -bottom-px -right-px rounded-tl-[30px] pl-3 pt-3" style={{ background: cut }}>
      <span className="absolute -top-6 right-0" style={inverse('0 0')} />
      <span className="absolute -left-6 bottom-0" style={inverse('0 0')} />
      <Link to={to} aria-label={label} className="grid size-12 place-items-center rounded-full bg-brand text-navy transition-colors after:absolute after:inset-0 hover:bg-navy hover:text-white"><ArrowUpRight size={20} /></Link>
    </span>
  )
}

/** Brin d'ADN dessiné en SVG, utilisé en fond très léger. */
const steps = Array.from({ length: 34 }, (_, i) => i)
export const Dna = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 700 180" className={`pointer-events-none absolute text-brand ${className}`} fill="currentColor" aria-hidden="true">
    {steps.map((i) => {
      const x = 20 + i * 20, wave = Math.sin(i * 0.42) * 62
      return (
        <g key={i}>
          <line x1={x} x2={x} y1={90 + wave} y2={90 - wave} stroke="currentColor" strokeWidth="1.5" opacity=".5" />
          <circle cx={x} cy={90 + wave} r={4.5 + Math.cos(i * 0.42) * 2} />
          <circle cx={x} cy={90 - wave} r={4.5 - Math.cos(i * 0.42) * 2} />
        </g>
      )
    })}
  </svg>
)

export const SectionTitle = ({ children, text, className = '' }: { children: React.ReactNode; text?: string; className?: string }) => (
  <div className={className}><h2 className="heading">{children}</h2>{text && <p className="mt-2 max-w-xl leading-relaxed">{text}</p>}</div>
)

/** Petite étiquette posée sur les cartes d'articles. */
export const TagPill = ({ children }: { children: string }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase text-navy">
    <span className="size-1.5 rounded-full bg-brand-ink" />{children}
  </span>
)

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Tone = 'brand' | 'navy' | 'outline' | 'light' | 'white'
const tones: Record<Tone, string> = {
  brand: 'bg-brand text-navy hover:bg-brand-dark',
  navy: 'bg-navy text-white hover:bg-navy-soft',
  outline: 'border-2 border-navy/20 text-navy hover:border-navy',
  light: 'border-2 border-white/35 text-white hover:border-white',
  white: 'bg-white text-navy hover:bg-mist',
}
interface Props { children: ReactNode; to?: string; href?: string; tone?: Tone; icon?: ReactNode; disabled?: boolean; className?: string; onClick?: () => void; type?: 'button' | 'submit' }

/** Bouton arrondi. Lien interne avec `to`, lien externe avec `href`, sinon bouton. */
export function Button({ children, to, href, tone = 'brand', icon, className = '', type = 'button', ...rest }: Props) {
  const style = `inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 py-2.5 font-medium transition-colors disabled:opacity-60 ${tones[tone]} ${className}`
  const content = <>{icon}{children}</>
  if (to) return <Link to={to} className={style}>{content}</Link>
  if (href) return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={style}>{content}</a>
  return <button type={type} className={style} {...rest}>{content}</button>
}

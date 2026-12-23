import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Tone = 'brand' | 'navy' | 'white'
const tones: Record<Tone, string> = {
  brand: 'bg-brand text-navy hover:bg-brand-dark',
  navy: 'bg-navy text-white hover:bg-navy-soft',
  white: 'bg-white text-navy hover:bg-mist',
}
interface Props { children: ReactNode; to?: string; tone?: Tone; icon?: ReactNode; disabled?: boolean; className?: string; onClick?: () => void; type?: 'button' | 'submit' }

/** Button with a small icon tile. A link when `to` is given. */
export function Button({ children, to, tone = 'brand', icon, className = '', type = 'button', ...rest }: Props) {
  const style = `group inline-flex min-h-13 items-center justify-between gap-4 rounded-[15px] py-2 pl-6 pr-2 font-medium transition-colors disabled:opacity-60 ${tones[tone]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      <span className={`grid size-10 place-items-center rounded-[10px] transition-transform group-hover:translate-x-0.5 ${tone === 'white' ? 'bg-navy text-white' : 'bg-white text-navy'}`}>
        {icon ?? <ArrowRight size={18} />}
      </span>
    </>
  )
  return to ? <Link to={to} className={style}>{content}</Link> : <button type={type} className={style} {...rest}>{content}</button>
}

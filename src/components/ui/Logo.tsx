import { Link } from 'react-router-dom'

/**
 * Logo FadakCare : symbole (image) et nom écrit en texte.
 * Sur fond sombre (`light`), le symbole est posé sur une pastille blanche, sinon sa partie bleu marine disparaîtrait.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="FadakCare - accueil" className="inline-flex shrink-0 items-center gap-2.5">
      <span className={light ? 'grid size-12 place-items-center rounded-xl bg-white' : ''}>
        <img src="/images/logo-mark.webp" alt="" width={48} height={43} decoding="async" className={light ? 'w-9' : 'w-12'} />
      </span>
      <span className="leading-none">
        <span className={`block text-[26px] font-bold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
          Fadak<span className="text-brand">Care</span>
        </span>
        <span className={`mt-1 block text-[9.5px] font-medium tracking-[0.2em] ${light ? 'text-white/70' : 'text-body'}`}>SANTÉ &amp; TECHNOLOGIE</span>
      </span>
    </Link>
  )
}

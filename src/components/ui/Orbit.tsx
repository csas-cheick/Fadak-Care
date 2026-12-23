import { useId } from 'react'

/**
 * L'orbite du logo : une ellipse inclinée. Le motif graphique de tout le site.
 * `half="front"` ne dessine que la moitié avant, pour passer devant un objet comme dans le logo.
 */
export function Orbit({ className = '', half, draw = false, width = 5 }: { className?: string; half?: 'front'; draw?: boolean; width?: number }) {
  // Les identifiants de React contiennent des signes qu'url(#…) n'accepte pas partout.
  const id = `orbit${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className={`pointer-events-none ${className}`}>
      {half && <defs><clipPath id={id}><rect x="0" y="300" width="600" height="300" /></clipPath></defs>}
      <g transform="rotate(-24 300 300)" clipPath={half ? `url(#${id})` : undefined}>
        <ellipse cx="300" cy="300" rx="286" ry="112" pathLength={1} stroke="currentColor" strokeWidth={width} strokeLinecap="round" className={draw ? 'orbit-draw' : ''} />
      </g>
    </svg>
  )
}

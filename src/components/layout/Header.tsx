import { Menu } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { nav } from '@/data/site'
import { useOverlay } from '@/hooks/useOverlay'
import { SidePanel } from './SidePanel'

/** Onglet du menu : en vert quand sa page (ou une de ses sous-pages) est ouverte. */
const tab = (base: string) => ({ isActive }: { isActive: boolean }) => `${base} ${isActive ? 'text-brand' : 'text-white'}`

const DesktopNav = () => (
  <nav aria-label="Menu principal" className="ml-auto hidden lg:block">
    <ul className="flex items-center">
      {nav.map((item) => (
        <li key={item.to}>
          <NavLink to={item.to} end={item.to === '/'} className={tab('flex h-20 items-center whitespace-nowrap px-2 text-[15px] font-medium hover:text-brand xl:px-3.5 xl:text-[17px]')}>{item.label}</NavLink>
        </li>
      ))}
    </ul>
  </nav>
)

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  useOverlay(open, onClose)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-navy/60 lg:hidden" onClick={onClose}>
      <nav aria-label="Menu" onClick={(event) => event.stopPropagation()} className="h-full w-[290px] max-w-[85vw] overflow-y-auto bg-white p-5">
        <Logo />
        <ul className="mt-6">
          {nav.map((item) => (
            <li key={item.to} className="border-b border-line">
              <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `block py-3 font-medium ${isActive ? 'text-brand-ink' : 'text-navy'}`}>{item.label}</NavLink>
            </li>
          ))}
        </ul>
        <Link to="/contact" className="mt-6 block rounded-[15px] bg-brand py-3.5 text-center font-medium text-navy">Prendre rendez-vous</Link>
        <SocialLinks className="mt-6 gap-1" itemClassName="size-11 rounded-md border border-line text-navy" limit={4} />
      </nav>
    </div>
  )
}

export function Header() {
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState(false)
  const closeMenu = useCallback(() => setMenu(false), [])
  const closePanel = useCallback(() => setPanel(false), [])
  const { pathname } = useLocation()
  useEffect(() => { setMenu(false); setPanel(false) }, [pathname])
  return (
    <>
      <header className="sticky top-0 z-30 bg-navy">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center px-4 lg:h-20">
          <Logo light />
          <DesktopNav />
          <div className="ml-auto flex items-center gap-2.5 lg:ml-4">
            <Link to="/contact" className="hidden h-[50px] items-center whitespace-nowrap rounded-[15px] bg-brand px-4 font-medium xl:px-6 text-navy transition-colors hover:bg-brand-dark sm:flex">Rendez-vous</Link>
            <button type="button" onClick={() => setPanel(true)} aria-label="Ouvrir le panneau d’informations" className="hidden size-[50px] place-items-center rounded-[15px] bg-white text-navy lg:grid"><Menu size={24} /></button>
            <button type="button" onClick={() => setMenu(true)} aria-label="Ouvrir le menu" aria-expanded={menu} className="grid size-11 place-items-center text-white lg:hidden"><Menu size={30} /></button>
          </div>
        </div>
      </header>
      <MobileNav open={menu} onClose={closeMenu} />
      <SidePanel open={panel} onClose={closePanel} />
    </>
  )
}

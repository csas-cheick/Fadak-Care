import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

/** Remonte en haut à chaque changement de page, ou va à l'ancre demandée (#equipe…). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // Les accolades comptent : les navigateurs récents renvoient ici une promesse, que React prendrait pour une fonction de nettoyage.
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    // La page peut encore se charger : on attend que la cible existe.
    let tries = 0
    const timer = setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target || ++tries > 20) { clearInterval(timer); target?.scrollIntoView() }
    }, 50)
    return () => clearInterval(timer)
  }, [pathname, hash])
  return null
}

export const Loading = () => <div className="grid min-h-[60vh] place-items-center" role="status"><span className="size-11 animate-spin rounded-full border-4 border-mist border-t-brand-ink" /><span className="sr-only">Chargement</span></div>

export const Layout = () => (
  <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Aller au contenu</a>
    <Header />
    <main id="main" className="overflow-x-clip"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>
    <Footer />
  </>
)

import { useEffect, useRef, useState } from 'react'

/** Vrai dès que l’élément est entré à l’écran. */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Vrai aussi pour un contenu déjà au-dessus de l’écran à l’ouverture (bouton retour).
        if (entry && (entry.isIntersecting || entry.boundingClientRect.top < 0)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return { ref, inView }
}

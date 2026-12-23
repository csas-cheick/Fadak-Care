/** Marque, coordonnées et navigation. Tout le site suit ce fichier. */
export const site = {
  name: 'FadakCare',
  tagline: 'Santé & Technologie',
  motto: 'Surveiller, prévenir, protéger',
  phone: '+227 88 51 81 54',
  phoneHref: 'tel:+22788518154',
  /** À confirmer : ce numéro doit être actif sur WhatsApp. */
  whatsapp: 'https://wa.me/22788518154',
  /** À remplacer par l'adresse réelle dès qu'elle existe. */
  email: 'contact@example.com',
  city: 'Niamey, Niger',
  /** Horaires à confirmer. */
  hours: [['Lundi - vendredi', '8h - 18h'], ['Samedi', '8h - 13h']] as [string, string][],
  mapQuery: 'Niamey, Niger',
  about:
    'Plateforme e-santé basée à Niamey : téléconsultation, suivi des maladies chroniques et orientation médicale, sur le modèle du médecin de famille.',
}

/** Remplacer les adresses par les vraies pages FadakCare quand elles existent. */
export const socials = [
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/' },
  { name: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
] as const

/** Menu de l'en-tête : un onglet, une page. */
export const nav = [
  { label: 'Accueil', to: '/' },
  { label: 'Équipe', to: '/equipe' },
  { label: 'Conseils', to: '/conseils' },
  { label: 'Contact', to: '/contact' },
]

export const footerColumns = [
  {
    title: 'Services',
    links: [
      { label: 'Téléconsultation', to: '/contact?service=teleconsultation' },
      { label: 'Suivi des maladies chroniques', to: '/contact?service=suivi-chronique' },
      { label: 'Check-up santé', to: '/contact?service=check-up' },
      { label: 'Orientation médicale', to: '/contact?service=orientation' },
      { label: 'Tous les services', to: '/#services' },
    ],
  },
  {
    title: 'FadakCare',
    links: [
      { label: "L'équipe", to: '/equipe' },
      { label: 'Conseils santé', to: '/conseils' },
    ],
  },
  {
    title: 'Aide',
    links: [
      { label: 'Prendre rendez-vous', to: '/contact' },
      { label: 'Questions fréquentes', to: '/#faq' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

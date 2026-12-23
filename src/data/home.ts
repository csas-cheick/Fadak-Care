/**
 * Contenus utilisés seulement par les sections de la page d'accueil.
 * Les services, l'équipe, la FAQ et les articles viennent de `content.ts`.
 * Les photos des personnes sont provisoires.
 */
import { Activity, HeartHandshake, HeartPulse, Hospital, Lock, MapPinned, Repeat, ShieldPlus, Stethoscope, UsersRound, type LucideIcon } from 'lucide-react'
import { site } from './site'

export const strengths = [
  'Médecin de famille digital', 'Suivi dans la durée', 'Orientation médicale structurée', 'Coordination des soins',
  'Prévention et éducation', 'Dossier médical numérique', 'Paiement par mobile money', 'Adapté au contexte local',
]

export const commitments = [
  'Un médecin référent accessible', 'Une relation de confiance durable', 'Des soins coordonnés',
  'La prévention avant tout', 'Le respect de la confidentialité', "L'éthique médicale",
]

export const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Stethoscope, title: 'Un médecin référent', text: 'Un médecin qui vous connaît et assure votre orientation et votre suivi dans la durée.' },
  { icon: MapPinned, title: 'Moins de déplacements', text: 'Consultez à distance et ne vous déplacez que lorsque c’est vraiment nécessaire.' },
  { icon: Repeat, title: 'Un suivi continu', text: 'Rappels, contrôles planifiés et dossier médical : votre suivi ne s’interrompt pas.' },
  { icon: Lock, title: 'Vos données protégées', text: 'Données chiffrées, accès contrôlé et consentement explicite pour chaque usage.' },
]

/** La devise, verbe par verbe. */
export const motto: { icon: LucideIcon; verb: string; text: string }[] = [
  { icon: Activity, verb: 'Surveiller', text: 'vos mesures, vos traitements et l’évolution de votre santé' },
  { icon: ShieldPlus, verb: 'Prévenir', text: 'les complications évitables, en agissant tôt' },
  { icon: HeartHandshake, verb: 'Protéger', text: 'votre santé, celle de vos proches et vos données' },
]

/** `icon` illustre la carte ; `image` (photo provisoire) sert aux pastilles de visages. */
export interface AudienceCard { name: string; title: string; text: string; icon: LucideIcon; image: string }
export const audienceCards: AudienceCard[] = [
  { name: 'Patients', icon: HeartPulse, title: 'Des soins plus proches', text: 'Accès rapide aux soins, suivi continu, accompagnement personnalisé et plus d’autonomie dans sa santé, avec un médecin référent.', image: '/images/person-1.webp' },
  { name: 'Professionnels de santé', icon: Stethoscope, title: 'Un suivi mieux organisé', text: 'Un suivi mieux structuré, du temps médical optimisé, une aide à la décision et un revenu plus stable fondé sur le suivi dans la durée.', image: '/images/person-2.webp' },
  { name: 'Familles et diaspora', icon: UsersRound, title: 'Veiller sur ses proches', text: 'Suivre la santé d’un parent ou d’un proche resté au pays, même à distance, et savoir qu’il est accompagné.', image: '/images/person-3.webp' },
  { name: 'Système de santé', icon: Hospital, title: 'Des hôpitaux moins engorgés', text: 'Moins d’hospitalisations évitables, moins de coûts inutiles et un parcours de soins mieux coordonné et traçable.', image: '/images/person-4.webp' },
]

export const openHours = site.hours

/** Photo de chaque article sur l'accueil, par slug. */
export const postImages: Record<string, string> = {
  'hypertension-suivi-regulier': '/images/conseil-tension.webp',
  'diabete-gestes-quotidien': '/images/conseil-diabete.webp',
  'preparer-teleconsultation': '/images/conseil-teleconsultation.webp',
  'ne-plus-oublier-ses-medicaments': '/images/conseil-medicaments.webp',
  'check-up-faire-le-point': '/images/conseil-check-up.webp',
  'suivre-un-proche-a-distance': '/images/family.webp',
}

/** Lien YouTube intégré (https://www.youtube.com/embed/ID). Vide : la fenêtre annonce la vidéo pour bientôt. */
export const videoUrl = ''

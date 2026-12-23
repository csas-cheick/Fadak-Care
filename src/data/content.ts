/**
 * Contenu du site, tiré du document « FADAK-CARE Project ».
 * Les photos de l'équipe sont provisoires : elles seront remplacées par les vraies.
 */
import {
  Activity, CalendarCheck, ClipboardCheck, FolderHeart, ShieldCheck, Signpost,
  Stethoscope, Video, type LucideIcon,
} from 'lucide-react'

export interface Service { slug: string; name: string; icon: LucideIcon; summary: string; text: string; steps: string[] }
export const services: Service[] = [
  {
    slug: 'teleconsultation', name: 'Téléconsultation', icon: Video,
    summary: 'Consultez un médecin ou un spécialiste en audio ou en vidéo, sans long déplacement.',
    text: 'La téléconsultation vous met en relation avec un médecin ou un spécialiste, par audio ou vidéo sécurisée. Elle réduit les déplacements et les délais, surtout loin des grands centres. Elle complète la consultation en personne sans la remplacer : si votre état le demande, le médecin vous oriente vers une structure de soins.',
    steps: ['Demande de rendez-vous en ligne ou par téléphone', 'Questions préalables pour vérifier que la téléconsultation convient', 'Consultation audio ou vidéo sécurisée', 'Compte rendu ajouté à votre dossier médical', 'Orientation vers une consultation physique si nécessaire', 'Paiement par mobile money ou carte bancaire'],
  },
  {
    slug: 'suivi-chronique', name: 'Suivi des maladies chroniques', icon: Activity,
    summary: 'Hypertension, diabète, asthme : un suivi régulier pour éviter les complications.',
    text: "Les maladies chroniques demandent un suivi dans la durée. Avec votre médecin référent, vous planifiez les contrôles, suivez vos mesures et recevez des rappels pour vos médicaments. Le médecin voit l'évolution et adapte la prise en charge au bon moment.",
    steps: ['Un médecin référent qui vous connaît', 'Rappels de prise de médicaments', 'Suivi des mesures : tension, glycémie, poids', 'Consultations de contrôle planifiées', 'Historique complet dans votre dossier', 'Conseils pour mieux vivre avec la maladie'],
  },
  {
    slug: 'check-up', name: 'Check-up santé', icon: ClipboardCheck,
    summary: 'Un bilan de santé pour repérer tôt les facteurs de risque.',
    text: "Le check-up fait le point sur votre santé, même quand tout va bien. Il permet de repérer tôt un facteur de risque, comme une tension élevée ou un taux de sucre anormal, et d'agir avant l'apparition de complications.",
    steps: ['Questionnaire sur vos antécédents et votre mode de vie', 'Échange avec un médecin', 'Examens complémentaires prescrits si besoin', 'Résultats expliqués simplement', 'Conseils de prévention personnalisés', 'Suivi proposé si un risque est détecté'],
  },
  {
    slug: 'orientation', name: 'Orientation médicale', icon: Signpost,
    summary: 'Savoir quel professionnel consulter, et où, au bon moment.',
    text: "Face à un symptôme, il n'est pas toujours facile de savoir vers qui se tourner. Un médecin vous écoute et vous oriente vers le bon spécialiste ou la bonne structure de soins, pour éviter les retards de prise en charge.",
    steps: ['Écoute de votre situation par un médecin', 'Évaluation du degré d’urgence', 'Choix du spécialiste ou de la structure adaptée', 'Prise de rendez-vous facilitée', 'Transmission des informations utiles', 'Suivi après la consultation'],
  },
  {
    slug: 'rendez-vous-specialiste', name: 'Rendez-vous avec un spécialiste', icon: CalendarCheck,
    summary: 'Accédez plus simplement aux spécialistes partenaires.',
    text: 'Les spécialistes sont rares et souvent concentrés dans les grandes villes. FadakCare vous aide à obtenir un rendez-vous avec un spécialiste partenaire, en téléconsultation ou en personne.',
    steps: ['Demande en ligne ou par téléphone', 'Choix du spécialiste adapté', 'Confirmation du créneau', 'Rappel avant le rendez-vous', 'Consultation à distance ou sur place', 'Compte rendu dans votre dossier'],
  },
  {
    slug: 'prevention', name: 'Prévention et éducation', icon: ShieldCheck,
    summary: 'Des conseils clairs pour rester en bonne santé et bien suivre son traitement.',
    text: 'Mieux comprendre sa santé aide à mieux la protéger. FadakCare partage des conseils simples, des rappels de prévention et des explications sur les traitements, dans plusieurs langues.',
    steps: ['Conseils adaptés à votre profil', 'Rappels de prévention et de dépistage', 'Explications sur vos traitements', 'Contenus en plusieurs langues', 'Messages par WhatsApp ou SMS', 'Réponses à vos questions'],
  },
  {
    slug: 'dossier-medical', name: 'Dossier médical numérique', icon: FolderHeart,
    summary: 'Antécédents, allergies, traitements et comptes rendus réunis au même endroit.',
    text: 'Votre dossier médical numérique rassemble vos antécédents, allergies, traitements et comptes rendus. Les médecins qui vous suivent disposent ainsi des bonnes informations, et vos données restent protégées.',
    steps: ['Antécédents et allergies', 'Traitements en cours', 'Comptes rendus de consultation', 'Résultats d’examens', 'Accès réservé aux médecins que vous autorisez', 'Données chiffrées et sauvegardées'],
  },
  {
    slug: 'triage', name: 'Triage médical', icon: Stethoscope,
    summary: 'Quelques questions pour évaluer l’urgence et choisir la bonne prise en charge.',
    text: "Le triage médical évalue rapidement votre situation à l'aide de questions simples. Il permet de vous diriger vers la bonne prise en charge : conseil, téléconsultation, consultation en personne ou urgences.",
    steps: ['Questions simples sur vos symptômes', 'Évaluation du degré d’urgence', 'Conseil, téléconsultation ou consultation sur place', 'Orientation immédiate vers les urgences si besoin', 'Validation par un médecin', 'Trace conservée dans votre dossier'],
  },
]

export interface Member { slug: string; name: string; role: string; detail: string; bio: string; image: string }
/** Photos provisoires. */
export const team: Member[] = [
  {
    slug: 'mohamed-al-moucharrafou', name: 'Mohamed Al-Moucharrafou Salihou Ahmed', role: 'Fondateur',
    detail: 'Interne des hôpitaux du Niger', image: '/images/doctor-1.webp',
    bio: "Fondateur de FadakCare, il porte la vision du projet : faire de l'accès aux soins un service continu, coordonné et personnalisé, sur le modèle du médecin de famille, pour réduire les complications évitables des maladies chroniques au Niger.",
  },
  {
    slug: 'issoufou-aboubacar', name: 'Issoufou Aboubacar', role: 'Médecin assistant',
    detail: 'Équipe médicale', image: '/images/doctor-2.webp',
    bio: "Médecin assistant au sein de FadakCare, il participe au suivi des patients, à l'orientation médicale et à la qualité des soins proposés sur la plateforme.",
  },
  {
    slug: 'cheikh-salihou-ahmed', name: 'Cheikh Salihou Ahmed Cheikh Chaibou', role: 'Informaticien',
    detail: 'Équipe technologique', image: '/images/doctor-4.webp',
    bio: 'Informaticien de FadakCare, il conçoit la plateforme : site, prise de rendez-vous, téléconsultation et protection des données de santé.',
  },
]

export const faqs: [string, string][] = [
  ["Qu'est-ce que FadakCare ?", 'Une plateforme e-santé basée à Niamey. Elle propose la téléconsultation, le suivi des maladies chroniques, le check-up, l’orientation médicale et la prise de rendez-vous avec des spécialistes, sur le modèle du médecin de famille.'],
  ['La téléconsultation remplace-t-elle une consultation en personne ?', 'Non, elle la complète. Si votre état le demande, le médecin vous oriente vers une consultation physique ou une structure de soins.'],
  ['Comment prendre rendez-vous ?', 'Remplissez le formulaire de rendez-vous, appelez-nous ou écrivez-nous sur WhatsApp. Nous vous recontactons pour confirmer le créneau.'],
  ['Comment payer ?', 'Le paiement se fera par mobile money (MyNita, Amana, Airtel Money…) ou par carte bancaire, à l’acte ou par abonnement de suivi.'],
  ['Mes données de santé sont-elles protégées ?', 'Oui. Les données sont chiffrées, l’accès est contrôlé et tracé, et rien n’est fait sans votre consentement, que vous pouvez retirer à tout moment.'],
  ['Que faire en cas d’urgence ?', 'FadakCare n’est pas un service d’urgence. En cas d’urgence, rendez-vous immédiatement au service des urgences le plus proche.'],
]

export interface Block { h?: string; p: string }
export interface Post { slug: string; title: string; category: string; excerpt: string; body: Block[] }
/** Conseils généraux : ils ne remplacent pas l'avis de votre médecin. */
export const posts: Post[] = [
  {
    slug: 'hypertension-suivi-regulier', title: 'Hypertension : pourquoi le suivi régulier change tout', category: 'Maladies chroniques',
    excerpt: 'Souvent silencieuse, l’hypertension se surveille. Mesurer sa tension et suivre son traitement évite bien des complications.',
    body: [
      { p: 'L’hypertension artérielle est fréquente et souvent silencieuse : on peut avoir une tension trop élevée pendant des années sans rien ressentir. Avec le temps, elle fatigue pourtant le cœur, les vaisseaux, les reins et le cerveau. C’est pourquoi on la surveille, même quand on se sent bien.' },
      { h: 'Mesurer régulièrement', p: 'Faites contrôler votre tension à chaque consultation et, si votre médecin le conseille, mesurez-la chez vous, au calme, assis, avant de prendre vos médicaments. Notez les résultats pour les montrer à votre médecin.' },
      { h: 'Suivre son traitement sans l’interrompre', p: 'Prenez le traitement tous les jours, même si vous vous sentez bien. N’arrêtez jamais un médicament et n’en changez pas la dose sans l’avis de votre médecin. Des rappels aident à ne pas oublier.' },
      { h: 'Les bons gestes au quotidien', p: 'Réduire le sel, bouger chaque jour, éviter le tabac et garder un poids adapté aident à faire baisser la tension. Votre médecin vous conseille selon votre situation.' },
    ],
  },
  {
    slug: 'diabete-gestes-quotidien', title: 'Diabète : des gestes simples au quotidien', category: 'Maladies chroniques',
    excerpt: 'Alimentation, activité physique, contrôles réguliers : les habitudes qui aident à garder le diabète sous contrôle.',
    body: [
      { p: 'Le diabète se vit au quotidien. Quelques habitudes, adaptées avec votre médecin, aident à garder la glycémie dans les objectifs et à éviter les complications.' },
      { h: 'À table', p: 'Limitez les boissons sucrées et les sucreries, privilégiez les légumes, les légumineuses et des repas réguliers. Votre médecin peut vous orienter selon vos habitudes.' },
      { h: 'Bouger', p: 'Une marche quotidienne est déjà utile. L’activité physique aide le corps à mieux utiliser le sucre.' },
      { h: 'Surveiller', p: 'Suivez votre traitement, faites les contrôles demandés et regardez vos pieds chaque jour : une petite plaie doit être montrée au médecin. Si vous vous sentez faible, tremblant ou en sueur, prévenez votre médecin pour savoir quoi faire.' },
    ],
  },
  {
    slug: 'preparer-teleconsultation', title: 'Bien préparer sa téléconsultation', category: 'Téléconsultation',
    excerpt: 'Un endroit calme, vos ordonnances, vos dernières mesures : quelques préparatifs pour tirer le meilleur de l’échange.',
    body: [
      { p: 'Une téléconsultation réussie se prépare en quelques minutes. Le médecin dispose ainsi de toutes les informations utiles.' },
      { h: 'Avant', p: 'Installez-vous dans un endroit calme et éclairé, vérifiez la batterie et la connexion. Préparez vos ordonnances, vos résultats d’examens et vos dernières mesures (tension, glycémie, poids).' },
      { h: 'Pendant', p: 'Notez vos questions à l’avance pour ne rien oublier. Un proche peut vous aider si vous le souhaitez.' },
      { h: 'Quand ce n’est pas adapté', p: 'En cas d’urgence (douleur dans la poitrine, difficulté à respirer, perte de connaissance), ne faites pas de téléconsultation : rendez-vous immédiatement aux urgences.' },
    ],
  },
  {
    slug: 'ne-plus-oublier-ses-medicaments', title: 'Ne plus oublier ses médicaments', category: 'Traitement',
    excerpt: 'Rappels, pilulier, routine : des astuces simples pour suivre son traitement sans interruption.',
    body: [
      { p: 'Un traitement n’agit bien que s’il est pris régulièrement. Les oublis sont fréquents : quelques astuces aident à les éviter.' },
      { h: 'Créer une routine', p: 'Prenez vos médicaments à heure fixe, en les associant à un geste quotidien : le petit-déjeuner, une prière, le coucher.' },
      { h: 'Se faire aider', p: 'Un pilulier, un rappel sur le téléphone ou un proche peuvent vous aider. Pensez à renouveler l’ordonnance avant la fin des boîtes.' },
      { h: 'En cas d’oubli', p: 'Ne doublez pas la dose suivante sans avis. Demandez à votre médecin ou à votre pharmacien ce qu’il faut faire, et ne stoppez jamais un traitement de vous-même.' },
    ],
  },
  {
    slug: 'check-up-faire-le-point', title: 'Le check-up : faire le point même quand tout va bien', category: 'Prévention',
    excerpt: 'Un bilan de santé permet de repérer tôt les facteurs de risque, avant les premiers symptômes.',
    body: [
      { p: 'Beaucoup de maladies commencent sans bruit. Un bilan de santé régulier permet de les repérer tôt, quand elles sont plus faciles à prendre en charge.' },
      { h: 'Ce qu’il peut comprendre', p: 'Selon votre âge et vos antécédents, le médecin peut vérifier la tension, le poids, la glycémie ou d’autres examens. Il vous explique les résultats et ce qu’ils signifient pour vous.' },
      { h: 'À quel rythme ?', p: 'Le rythme dépend de votre âge, de vos antécédents familiaux et de votre mode de vie. Votre médecin vous propose celui qui vous convient.' },
    ],
  },
  {
    slug: 'suivre-un-proche-a-distance', title: 'Suivre la santé d’un proche à distance', category: 'Famille',
    excerpt: 'Pour la diaspora comme pour les familles, des solutions pour accompagner un proche malgré la distance.',
    body: [
      { p: 'Vivre loin d’un parent âgé ou malade est une source d’inquiétude. Le suivi à distance permet de l’accompagner sans être sur place.' },
      { h: 'Organiser le suivi', p: 'Consultations planifiées, rappels de traitement, contrôles réguliers : un médecin référent veille sur votre proche dans la durée.' },
      { h: 'Respecter son choix', p: 'Les informations médicales appartiennent à votre proche. Vous recevez des nouvelles uniquement avec son accord.' },
    ],
  },
]
export const categories: [string, number][] = [...new Set(posts.map((post) => post.category))].map(
  (name) => [name, posts.filter((post) => post.category === name).length],
)

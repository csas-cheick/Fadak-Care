# FadakCare - site vitrine

React 19, TypeScript, Tailwind CSS 4, Vite et React Router. Police : Lexend.

## Commandes

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vérifie les types puis compile dans dist/
npm run preview    # sert la version compilée
```

## Pages

| Adresse | Page |
| --- | --- |
| `/` | Accueil |
| `/equipe`, `/equipe/:slug` | L'équipe et fiche d'un membre |
| `/conseils`, `/conseils/:slug` | Conseils santé et article |
| `/contact` | Contact et prise de rendez-vous (`?service=<slug>` présélectionne le service) |

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Nom, devise, téléphone, WhatsApp, e-mail, horaires, réseaux, onglets de l'en-tête, pied de page | `src/data/site.ts` |
| Services, équipe, FAQ, articles | `src/data/content.ts` |
| Couleurs, police, espacements | `src/index.css` |
| Sections de l'accueil (et leurs boutons, formulaire, animations) | `src/components/home/` |
| Contenus propres à l'accueil (atouts, raisons, publics, photos des articles, vidéo) | `src/data/home.ts` |
| Blocs des autres pages | `src/components/sections/` |
| Logo, motif d'orbite, maquette de téléphone, boutons | `src/components/ui/` |
| Pages, routes | `src/pages/`, `src/App.tsx` |
| Photos et logo | `public/images/` |

Couleurs : le vert `brand` (#2ae679) sert aux fonds et aux boutons, toujours avec du texte bleu nuit.
Sur fond clair, le texte vert utilise `brand-ink` (#0f7d44), plus lisible.

## Formulaires

Un seul formulaire, sur la page Contact : rendez-vous (un service choisi, envoyé avec `kind: "appointment"`) ou question (`kind: "contact"`). Il n'est relié à aucun serveur. Tant que `VITE_FORM_ENDPOINT` est vide (voir `.env.example`), rien n'est envoyé et le
visiteur en est informé. Une fois l'adresse renseignée, le formulaire y envoie du JSON en `POST`.

## Avant la mise en ligne

- Photos de l'équipe : remplacer `doctor-1.webp`, `doctor-2.webp` et `doctor-4.webp` (photos de modèles Unsplash).
- À confirmer dans `src/data/site.ts` : e-mail (`contact@example.com`), numéro WhatsApp, horaires, liens des réseaux sociaux.
- Date de lancement.
- Pages légales : supprimées à la demande. Une politique de confidentialité et des conditions d'utilisation seront nécessaires avant de recueillir des données de santé.
- Configurer l'hébergeur pour renvoyer `index.html` sur toutes les adresses (application monopage).

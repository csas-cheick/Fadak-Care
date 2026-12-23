import { Link } from 'react-router-dom'
import type { Post } from '@/data/content'

/** Carte d'article sans photo : légère à charger, même avec une connexion faible. */
export const PostCard = ({ post }: { post: Post }) => (
  <article className="group relative flex flex-col rounded-[28px] border-2 border-line p-7 transition-colors hover:border-navy">
    <p className="text-sm font-medium text-brand-ink">{post.category}</p>
    <h3 className="mt-3 text-xl leading-snug"><Link to={`/conseils/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link></h3>
    <p className="mt-3 flex-1">{post.excerpt}</p>
    <p className="mt-6 font-medium text-navy underline decoration-brand decoration-2 underline-offset-4">Lire l’article</p>
  </article>
)

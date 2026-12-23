import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionTitle, TagPill } from './ui/bits'
import { Button } from './ui/Button'
import { posts, type Post } from '@/data/content'
import { postImages } from '@/data/home'

const RoundArrow = ({ className = '' }: { className?: string }) => (
  <span className={`grid size-12 shrink-0 place-items-center rounded-full bg-white text-navy transition-colors group-hover:bg-brand ${className}`}><ArrowUpRight size={20} /></span>
)

/** Carte photo, titre posé sur l'image. */
export const PostCard = ({ post, className = '' }: { post: Post; className?: string }) => (
  <article className={`group relative overflow-hidden rounded-[30px] bg-navy ${className}`}>
    <img src={postImages[post.slug]} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
    <span className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/30 to-transparent" />
    <div className="absolute inset-0 flex flex-col justify-between p-6">
      <div><TagPill>{post.category}</TagPill></div>
      <div className="flex items-end justify-between gap-4">
        <h3 className="text-xl font-semibold leading-snug text-white"><Link to={`/conseils/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link></h3>
        <RoundArrow />
      </div>
    </div>
  </article>
)

const [first, second, third, fourth] = posts as [Post, Post, Post, Post]

export const BlogPreview = () => (
  <section className="section">
    <div className="shell">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <SectionTitle>Nos conseils<br />santé</SectionTitle>
        <Button to='/conseils'>Tous les articles</Button>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:h-[550px] lg:grid-cols-[1.35fr_1.7fr_1fr] lg:grid-rows-2">
        <article className="flex min-h-[440px] flex-col gap-6 rounded-[30px] bg-mist p-7 lg:row-span-2">
          <div className="flex flex-col items-start gap-5">
            <div><TagPill>{first.category}</TagPill><h3 className="mt-4 text-2xl font-semibold leading-snug">{first.title}</h3></div>
            <Button to={`/conseils/${first.slug}`}>Lire l’article</Button>
          </div>
          <img src={postImages[first.slug]} alt="" loading="lazy" className="min-h-48 w-full flex-1 rounded-[22px] object-cover" />
        </article>
        <PostCard post={second} className="min-h-[440px] lg:row-span-2" />
        <article className="group relative flex min-h-56 flex-col justify-between gap-4 rounded-[30px] bg-mist p-6">
          <div>
            <TagPill>{third.category}</TagPill>
            <h3 className="mt-4 text-lg font-semibold leading-snug"><Link to={`/conseils/${third.slug}`} className="after:absolute after:inset-0">{third.title}</Link></h3>
          </div>
          <div className="flex items-end justify-between gap-4">
            <img src={postImages[third.slug]} alt="" loading="lazy" className="h-20 w-28 rounded-2xl object-cover" />
            <RoundArrow />
          </div>
        </article>
        <PostCard post={fourth} className="min-h-56" />
      </div>
    </div>
  </section>
)

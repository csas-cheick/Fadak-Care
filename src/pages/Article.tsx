import { useParams } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { CtaBand } from '@/components/sections/CtaBand'
import { PostCard } from '@/components/sections/PostCard'
import { posts } from '@/data/content'
import { site } from '@/data/site'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)
  if (!post) return <NotFound />
  const others = posts.filter((item) => item !== post && item.category === post.category).concat(posts.filter((item) => item !== post && item.category !== post.category)).slice(0, 3)
  return (
    <Page title={post.title} intro={`${post.category}. Par l’équipe ${site.name}.`} trail={[{ label: 'Conseils santé', to: '/conseils' }]}>
      <article className="section shell max-w-3xl">
        {post.body.map((block, index) => (
          <div key={index} className={index ? 'mt-9' : ''}>
            {block.h && <h2 className="mb-3 text-2xl">{block.h}</h2>}
            <p className={index ? 'text-[17.5px] leading-[1.75]' : 'lead text-navy'}>{block.p}</p>
          </div>
        ))}
        <p className="mt-12 rounded-[24px] bg-mist p-6 text-navy">
          Ces conseils sont généraux et ne remplacent pas l’avis de votre médecin. En cas de malaise, de douleur dans la
          poitrine ou de difficulté à respirer, rendez-vous immédiatement aux urgences.
        </p>
      </article>
      <section className="section bg-mist">
        <div className="shell">
          <h2 className="heading mb-10">À lire aussi</h2>
          <div className="grid gap-5 lg:grid-cols-3">{others.map((item) => <div key={item.slug} className="rounded-[28px] bg-white"><PostCard post={item} /></div>)}</div>
        </div>
      </section>
      <CtaBand />
    </Page>
  )
}

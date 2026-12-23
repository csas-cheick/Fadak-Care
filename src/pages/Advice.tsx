import { Search } from 'lucide-react'
import { Page } from '@/components/layout/Page'
import { PostCard } from '@/components/sections/PostCard'
import { Button } from '@/components/ui/Button'
import { categories } from '@/data/content'
import { usePosts } from '@/hooks/usePosts'

export default function Advice() {
  const list = usePosts()
  const chip = (active: boolean) => `min-h-11 rounded-full border-2 px-4 font-medium transition-colors ${active ? 'border-navy bg-navy text-white' : 'border-line text-navy hover:border-navy'}`
  return (
    <Page title="Conseils santé" intro="Des conseils simples pour prévenir, mieux vivre avec une maladie chronique et bien suivre son traitement. Ils ne remplacent pas l’avis de votre médecin.">
      <section className="section">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <label className="flex min-w-0 flex-1 basis-72 items-center gap-3 rounded-full border-2 border-line px-5 focus-within:border-brand-ink">
              <Search size={20} className="shrink-0 text-navy" />
              <span className="sr-only">Rechercher un conseil</span>
              <input type="search" value={list.search} onChange={(event) => list.setSearch(event.target.value)} placeholder="Rechercher : tension, diabète…" className="min-h-12 min-w-0 flex-1 bg-transparent text-navy outline-none placeholder:text-body" />
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Catégories">
              <button type="button" aria-pressed={!list.category} onClick={() => list.setCategory(undefined)} className={chip(!list.category)}>Tous</button>
              {categories.map(([name]) => <button key={name} type="button" aria-pressed={list.category === name} onClick={() => list.setCategory(name)} className={chip(list.category === name)}>{name}</button>)}
            </div>
          </div>
          {list.shown.length
            ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.shown.map((post) => <PostCard key={post.slug} post={post} />)}</div>
            : <p role="status" className="rounded-[28px] bg-mist p-8 text-navy">Aucun conseil ne correspond à « {list.search} ». Essayez un autre mot, ou <button type="button" onClick={list.reset} className="font-medium underline underline-offset-4">affichez tous les conseils</button>.</p>}
          {list.hasMore && <div className="mt-12 text-center"><Button tone="outline" onClick={list.more}>Afficher plus de conseils</Button></div>}
        </div>
      </section>
    </Page>
  )
}

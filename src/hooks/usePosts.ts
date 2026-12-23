import { useState } from 'react'
import { posts } from '@/data/content'

/** Conseils avec recherche, filtre par catégorie et « Afficher plus » (6 à la fois). */
export function usePosts() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>()
  const [count, setCount] = useState(6)
  const words = search.trim().toLowerCase()
  const found = posts.filter((post) =>
    (!category || post.category === category) &&
    `${post.title} ${post.category} ${post.excerpt}`.toLowerCase().includes(words))
  return {
    search, setSearch, category, setCategory,
    shown: found.slice(0, count),
    hasMore: found.length > count,
    more: () => setCount((value) => value + 6),
    reset: () => { setSearch(''); setCategory(undefined) },
  }
}

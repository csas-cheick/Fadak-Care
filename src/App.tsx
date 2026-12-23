import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout, Loading, ScrollToTop } from '@/components/layout/Layout'
import Home from '@/pages/Home'

const Advice = lazy(() => import('@/pages/Advice'))
const Article = lazy(() => import('@/pages/Article'))
const Contact = lazy(() => import('@/pages/Contact'))
const Member = lazy(() => import('@/pages/Member'))
const NotFound = lazy(() => import('@/pages/NotFound'))
const TeamPage = lazy(() => import('@/pages/Team'))

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="equipe" element={<TeamPage />} />
            <Route path="equipe/:slug" element={<Member />} />
            <Route path="conseils" element={<Advice />} />
            <Route path="conseils/:slug" element={<Article />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

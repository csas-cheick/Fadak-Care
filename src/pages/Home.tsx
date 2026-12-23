import { BlogPreview } from '@/components/home/BlogPreview'
import { ContactMap } from '@/components/home/Contact'
import { Facilities } from '@/components/home/Facilities'
import { Faq } from '@/components/home/Faq'
import { FeaturedDoctor } from '@/components/home/FeaturedDoctor'
import { Services } from '@/components/home/Services'
import { Stats } from '@/components/home/Stats'
import { Team } from '@/components/home/Team'
import { Testimonials } from '@/components/home/Testimonials'
import { WhyChoose } from '@/components/home/WhyChoose'
import { Hero } from '@/components/sections/Hero'
import { site } from '@/data/site'

export default function Home() {
  return (
    <>
      <title>{`${site.name} - ${site.tagline}`}</title>
      <Hero />
      <Facilities />
      <Stats />
      <Services />
      <WhyChoose />
      <Team />
      <Testimonials />
      <FeaturedDoctor />
      <Faq />
      <BlogPreview />
      <ContactMap />
    </>
  )
}

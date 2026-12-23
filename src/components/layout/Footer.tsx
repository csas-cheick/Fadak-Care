import { Link } from 'react-router-dom'
import { WhatsAppIcon } from '@/components/ui/bits'
import { Logo } from '@/components/ui/Logo'
import { Orbit } from '@/components/ui/Orbit'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { footerColumns, site } from '@/data/site'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white/75">
      <Orbit className="absolute -right-40 -top-24 w-[640px] text-white/[0.06]" width={3} />
      <div className="shell relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs">{site.about}</p>
            <ul className="mt-6 space-y-2">
              <li><a href={site.phoneHref} className="font-medium text-white hover:text-brand">{site.phone}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-brand"><WhatsAppIcon size={18} />WhatsApp</a></li>
              <li><a href={`mailto:${site.email}`} className="hover:text-brand">{site.email}</a></li>
              <li>{site.city}</li>
            </ul>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-5 text-lg text-white">{column.title}</h2>
              <ul className="space-y-3">{column.links.map((item) => <li key={item.label}><Link to={item.to} className="transition-colors hover:text-brand">{item.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 py-7">
          <p>© {new Date().getFullYear()} {site.name}. {site.motto}.</p>
          <SocialLinks className="gap-2" itemClassName="size-10 rounded-full bg-white/10 text-white" />
        </div>
      </div>
    </footer>
  )
}

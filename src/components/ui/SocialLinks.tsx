import { socials } from '@/data/site'

const paths: Record<string, string> = {
  whatsapp: 'M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.100 14.900l-.3-.2-2.900.8.8-2.800-.2-.3A8 8 0 0 1 12 4zM9 8c-.3 0-.7.1-1 .5-.3.4-1 1-1 2.400s1 2.800 1.200 3c.1.2 2 3.100 4.900 4.300 2.400 1 2.900.8 3.400.7.5-.1 1.700-.7 1.900-1.400.2-.7.2-1.300.2-1.400-.1-.1-.3-.2-.6-.4l-1.800-.9c-.3-.1-.5-.1-.7.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.200-.4-2.200-1.400-.8-.7-1.400-1.600-1.500-1.900-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.8-2C9.700 8 9.500 8 9.300 8H9z',
  tiktok: 'M16.500 2h-3.300v13.200a2.900 2.900 0 1 1-2.900-2.900c.3 0 .6 0 .9.1V9a6.300 6.300 0 1 0 5.300 6.200V8.600A7.700 7.700 0 0 0 21 10V6.700a4.500 4.500 0 0 1-4.500-4.700z',
  facebook: 'M14 8.500V6.800c0-.8.200-1.300 1.400-1.300H17V2.300C16.600 2.200 15.500 2 14.200 2 11.500 2 9.700 3.600 9.700 6.500v2H7V12h2.700v10H14V12h2.800l.5-3.500H14z',
  linkedin: 'M4.500 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3.300v12H3V9zm6 0h3.100v1.700c.5-.9 1.700-2 3.600-2 3.700 0 4.300 2.400 4.300 5.600V21h-3.300v-6c0-1.400 0-3.300-2-3.300s-2.400 1.600-2.400 3.200V21H9V9z',
  youtube: 'M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.800 2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800zM10 15V9l5.200 3L10 15z',
}

export function SocialLinks({ className = '', itemClassName = '', limit = 5 }: { className?: string; itemClassName?: string; limit?: number }) {
  return (
    <ul className={`flex ${className}`}>
      {socials.slice(0, limit).map((social) => (
        <li key={social.name}>
          <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className={`grid place-items-center transition-opacity hover:opacity-60 ${itemClassName}`}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={paths[social.icon]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

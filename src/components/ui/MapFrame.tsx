export const MapFrame = ({ query, className = '' }: { query: string; className?: string }) => (
  <iframe title={`Carte : ${query}`} src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={`border-0 bg-mist ${className}`} />
)

export const mapLink = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

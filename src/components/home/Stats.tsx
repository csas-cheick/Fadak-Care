import { Counter } from './ui/Counter'
import { NigerMap } from './ui/NigerMap'

/** Chiffres tirés du projet (objectifs), pas des résultats. */
const stats = [
  { value: <Counter to={8} />, label: 'Villes visées', detail: 'Niamey, Maradi, Zinder, Tahoua, Dosso, Tillabéri, Agadez et Diffa.' },
  { value: <Counter to={6} />, label: 'Langues prévues', detail: 'Français, haoussa, zarma, touareg, arabe et anglais.' },
  { value: '2032', label: 'Notre objectif', detail: 'Devenir la référence nationale de l’e-santé au Niger.' },
]

export const Stats = () => (
  <section className="relative overflow-hidden bg-navy py-20 text-white [clip-path:inset(0)] lg:py-28">
    {/* Carte fixe : la bande défile par-dessus. */}
    <div className="pointer-events-none fixed inset-0 grid place-items-center">
      <NigerMap className="w-[min(860px,130vw)] max-w-none" />
    </div>
    <div className="shell relative grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-[1.15fr_1fr_1fr_1fr] lg:gap-0">
      <div className="md:col-span-3 lg:col-span-1 lg:pr-10">
        <h2 className="max-w-[320px] text-2xl font-semibold leading-snug text-white lg:text-[28px]">Une plateforme pensée pour tout le Niger</h2>
        <p className="mt-3 max-w-[320px] text-white/65">Niamey d’abord, puis les grandes villes du pays.</p>
      </div>
      {stats.map((stat) => (
        <div key={stat.label} className="border-t border-white/15 pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:pl-8">
          <p className="text-5xl font-bold leading-none text-brand lg:text-6xl">{stat.value}</p>
          <p className="mt-4 text-lg font-semibold text-white">{stat.label}</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{stat.detail}</p>
        </div>
      ))}
    </div>
  </section>
)

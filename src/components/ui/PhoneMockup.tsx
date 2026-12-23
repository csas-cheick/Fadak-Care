import { BellRing, CalendarCheck, Check, Clock, FolderHeart, House, Video } from 'lucide-react'

/** Tension de la semaine (exemple), en mmHg. */
const week = [142, 138, 139, 134, 131, 129, 128]
const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

function Sparkline() {
  const max = 145, min = 125, w = 200, h = 54
  const points = week.map((value, i) => `${(i / (week.length - 1)) * w},${((max - value) / (max - min)) * h}`).join(' ')
  return (
    <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className="w-full" aria-hidden="true">
      <polyline points={points} fill="none" stroke="#2ae679" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {week.map((value, i) => <circle key={i} cx={(i / (week.length - 1)) * w} cy={((max - value) / (max - min)) * h} r="3.5" fill="#040947" />)}
    </svg>
  )
}

/** Écran « Votre suivi » du patient. */
const PatientScreen = () => (
  <div className="px-5 pb-4">
    <p className="text-[12px] text-body">Bonjour Aïcha</p>
    <p className="text-[17px] font-semibold">Votre suivi</p>

    <div className="mt-3 rounded-2xl bg-white p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-medium">Tension cette semaine</span>
        <span className="rounded-full bg-brand/25 px-2 py-0.5 text-[11px] font-semibold text-brand-ink">En baisse</span>
      </div>
      <div className="mt-2"><Sparkline /></div>
      <div className="mt-1 flex justify-between px-0.5 text-[10px] text-body">{days.map((day, i) => <span key={i}>{day}</span>)}</div>
    </div>

    <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-3.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand text-navy"><BellRing size={17} /></span>
      <span className="flex-1"><b className="block font-semibold">Traitement du matin</b><span className="text-[11px] text-body">8h00</span></span>
      <span className="grid size-6 place-items-center rounded-full bg-brand-ink text-white"><Check size={14} strokeWidth={3} /></span>
    </div>

    <div className="mt-3 rounded-2xl bg-navy p-3.5 text-white">
      <span className="flex items-center gap-2 text-[11px] text-white/70"><CalendarCheck size={14} />Prochain rendez-vous</span>
      <b className="mt-1 block text-[15px] font-semibold">Jeudi, 10h30</b>
      <span className="text-[12px] text-white/80">Téléconsultation avec votre médecin référent</span>
      <span className="mt-3 flex h-9 items-center justify-center gap-2 rounded-full bg-brand font-medium text-navy"><Video size={15} />Rejoindre</span>
    </div>
  </div>
)

/** Agenda du médecin (exemple) : jours de la semaine et rendez-vous des patients. */
const dates = [9, 10, 11, 12, 13, 14, 15]
const busy = [true, true, false, true, true, false, false]
const appointments = [
  { time: '08h30', name: 'Aïcha M.', reason: 'Suivi tension', state: 'done' },
  { time: '10h30', name: 'Moussa K.', reason: 'Téléconsultation', state: 'now' },
  { time: '14h00', name: 'Fatouma A.', reason: 'Check-up', state: 'confirmed' },
  { time: '16h00', name: 'Ibrahim S.', reason: 'Suivi diabète', state: 'pending' },
] as const
const states = { done: ['Terminé', 'bg-line text-body'], confirmed: ['Confirmé', 'bg-brand/25 text-brand-ink'], pending: ['En attente', 'bg-[#fff1d6] text-[#8a5a00]'] } as const

const AgendaScreen = () => (
  <div className="px-5 pb-4">
    <p className="text-[12px] text-body">Bonjour Docteur</p>
    <div className="flex items-baseline justify-between"><p className="text-[17px] font-semibold">Mon agenda</p><span className="text-[11px] text-body">Janvier</span></div>

    <div className="mt-3 grid grid-cols-7 gap-1 rounded-2xl bg-white p-2 text-center">
      {dates.map((date, i) => (
        <span key={date} className={`flex flex-col items-center rounded-xl py-1.5 ${i === 3 ? 'bg-navy text-white' : ''}`}>
          <span className={`text-[10px] ${i === 3 ? 'text-white/70' : 'text-body'}`}>{days[i]}</span>
          <b className="text-[13px] font-semibold">{date}</b>
          <span className={`mt-0.5 size-1 rounded-full ${busy[i] ? (i === 3 ? 'bg-brand' : 'bg-brand-ink') : 'bg-transparent'}`} />
        </span>
      ))}
    </div>

    <p className="mb-2 mt-3 flex items-center justify-between text-[11px] text-body"><span>Jeudi 12</span><span>4 rendez-vous</span></p>
    <ul className="space-y-2">
      {appointments.map((item) => item.state === 'now' ? (
        <li key={item.time} className="rounded-2xl bg-navy p-3 text-white">
          <span className="flex items-center justify-between text-[11px] text-white/70"><span className="flex items-center gap-1.5"><Clock size={12} />{item.time}</span><span className="flex items-center gap-1 text-brand"><span className="size-1.5 rounded-full bg-brand" />Maintenant</span></span>
          <b className="mt-1 block font-semibold">{item.name}</b>
          <span className="text-[11px] text-white/75">{item.reason}</span>
          <span className="mt-2 flex h-8 items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-medium text-navy"><Video size={14} />Démarrer</span>
        </li>
      ) : (
        <li key={item.time} className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5">
          <span className="w-10 shrink-0 text-[11px] font-semibold">{item.time}</span>
          <span className="min-w-0 flex-1"><b className="block truncate font-semibold">{item.name}</b><span className="block truncate text-[11px] text-body">{item.reason}</span></span>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${states[item.state][1]}`}>{states[item.state][0]}</span>
        </li>
      ))}
    </ul>
  </div>
)

/**
 * Écran de l'application FadakCare dessiné en HTML (illustration : les données sont des exemples).
 * `screen` : « suivi » du patient (par défaut) ou « agenda » du médecin.
 * Décoratif pour les lecteurs d'écran : le texte de la page décrit déjà les services.
 */
export function PhoneMockup({ className = '', screen = 'suivi' }: { className?: string; screen?: 'suivi' | 'agenda' }) {
  const agenda = screen === 'agenda'
  return (
    <div aria-hidden="true" className={`relative w-[290px] rounded-[46px] bg-navy p-3 shadow-float ${className}`}>
      <div className="overflow-hidden rounded-[36px] bg-mist text-[13px] leading-snug text-navy">
        <div className="flex items-center justify-between px-6 pb-2 pt-4 text-[11px] font-medium"><span>9:41</span><span className="h-5 w-20 rounded-full bg-navy" /><span>5G</span></div>
        {agenda ? <AgendaScreen /> : <PatientScreen />}
        <div className="flex justify-around border-t border-line bg-white py-3 text-body">
          <House size={19} className={agenda ? '' : 'text-navy'} /><CalendarCheck size={19} className={agenda ? 'text-navy' : ''} /><FolderHeart size={19} /><BellRing size={19} />
        </div>
      </div>
    </div>
  )
}

import { useScrollReveal } from '@/hooks/useScrollReveal'
import {
  Plane,
  BedDouble,
  MapPin,
  UtensilsCrossed,
  ShieldAlert,
} from 'lucide-react'

const SERVICES = [
  {
    icon: Plane,
    title: 'Visa & Documents',
    desc: 'Pick the right visa type for your situation. Complete document checklist, invitation letter support, and embassy submission guidance — no guesswork.',
  },
  {
    icon: BedDouble,
    title: 'Stay & Travel, Done Right',
    desc: 'Hotel traps, overpriced tickets, fake reviews — I help you book smart. High-speed trains, domestic flights, local stays vetted for real value.',
  },
  {
    icon: MapPin,
    title: 'Personalized Itinerary',
    desc: 'Beijing · Shanghai · Xi\'an · Chengdu · hidden gems. Custom routes built around your interests — not someone else\'s checklist.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Eat Like a Local',
    desc: 'Skip the tourist menus. I\'ll point you to the real deal: street food stalls, family-run restaurants, seasonal specialties only locals know.',
  },
  {
    icon: ShieldAlert,
    title: 'Emergency Backup',
    desc: 'Payment failures, medical needs, lost documents, booking issues — you have a local contact who can step in when things go sideways.',
  },
]

function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  desc: string
  index: number
}) {
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <div
      ref={ref}
      className={`group rounded-3xl p-8 bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-100/50 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
        <Icon className="h-6 w-6 text-blue-600" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </div>
  )
}

export default function Services() {
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="services" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Paid Consulting
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Expert help,{' '}
            <span className="text-blue-600">when you need it</span>
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-base leading-relaxed">
            One-on-one paid consulting. No templates, no automated replies — just
            real advice from someone who knows China inside out.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

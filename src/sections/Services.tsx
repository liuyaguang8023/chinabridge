import { useScrollReveal } from '@/hooks/useScrollReveal'
import {
  Plane,
  BedDouble,
  MapPin,
  UtensilsCrossed,
  ShieldAlert,
} from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

const SERVICE_KEYS = ['visa', 'stay', 'itinerary', 'food', 'emergency']

const SERVICE_ICONS = {
  visa: Plane,
  stay: BedDouble,
  itinerary: MapPin,
  food: UtensilsCrossed,
  emergency: ShieldAlert,
}

function ServiceCard({
  serviceKey,
  index,
}: {
  serviceKey: string
  index: number
}) {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.1)
  const Icon = SERVICE_ICONS[serviceKey as keyof typeof SERVICE_ICONS]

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
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{t(`services.${serviceKey}.title`)}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{t(`services.${serviceKey}.desc`)}</p>
    </div>
  )
}

export default function Services() {
  const { t } = useLanguage()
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
            {t('services.badge')}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            {t('services.title')}{' '}
            <span className="text-blue-600">{t('services.titleHighlight')}</span>
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-base leading-relaxed">
            {t('services.description')}
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {SERVICE_KEYS.map((key, i) => (
            <ServiceCard key={key} serviceKey={key} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

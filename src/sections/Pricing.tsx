import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useLanguage } from '@/i18n/LanguageContext'
import { Check } from 'lucide-react'

const PRICING_PLANS = [
  {
    key: 'visa',
    price: '$30',
    priceKey: 'pricing.visa.price',
  },
  {
    key: 'planning',
    price: '$100',
    priceKey: 'pricing.planning.price',
  },
  {
    key: 'premium',
    price: '$200',
    priceKey: 'pricing.premium.price',
    featured: true,
  },
]

const PLAN_FEATURES = {
  visa: ['pricing.visa.feature1', 'pricing.visa.feature2', 'pricing.visa.feature3', 'pricing.visa.feature4'],
  planning: ['pricing.planning.feature1', 'pricing.planning.feature2', 'pricing.planning.feature3', 'pricing.planning.feature4'],
  premium: ['pricing.premium.feature1', 'pricing.premium.feature2', 'pricing.premium.feature3', 'pricing.premium.feature4', 'pricing.premium.feature5'],
}

function PricingCard({ planKey, price, featured, index }: { planKey: string; price: string; featured?: boolean; index: number }) {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.1)
  const features = PLAN_FEATURES[planKey as keyof typeof PLAN_FEATURES]

  return (
    <div
      ref={ref}
      className={`relative rounded-3xl p-8 transition-all duration-500 ${
        featured
          ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/20 scale-105'
          : 'bg-white border border-gray-100 hover:shadow-xl'
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-700 text-white text-xs font-bold px-4 py-1.5 rounded-full">
          {t('pricing.popular')}
        </div>
      )}
      
      <h3 className={`text-lg font-semibold mb-2 ${featured ? 'text-white' : 'text-gray-900'}`}>
        {t(`pricing.${planKey}.title`)}
      </h3>
      <p className={`text-sm mb-6 ${featured ? 'text-blue-100' : 'text-gray-500'}`}>
        {t(`pricing.${planKey}.desc`)}
      </p>
      
      <div className="mb-8">
        <span className={`text-4xl font-bold ${featured ? 'text-white' : 'text-gray-900'}`}>{price}</span>
        <span className={featured ? 'text-blue-200' : 'text-gray-400'}> {t('pricing.startingFrom')}</span>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className={`h-5 w-5 flex-shrink-0 mt-0.5 ${featured ? 'text-blue-200' : 'text-blue-600'}`} />
            <span className={`text-sm ${featured ? 'text-blue-50' : 'text-gray-600'}`}>{t(feature)}</span>
          </li>
        ))}
      </ul>

      <a href="#cta" className="block">
        <button
          className={`w-full rounded-full py-3 font-medium transition-all duration-300 ${
            featured
              ? 'bg-white text-blue-600 hover:bg-blue-50'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {t('pricing.cta')}
        </button>
      </a>
    </div>
  )
}

export default function Pricing() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            {t('pricing.badge')}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            {t('pricing.title')}
            <span className="text-blue-600">{t('pricing.titleHighlight')}</span>
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-base">
            {t('pricing.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan, i) => (
            <PricingCard key={plan.key} planKey={plan.key} price={plan.price} featured={plan.featured} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

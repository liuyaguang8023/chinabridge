import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Star } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

const REVIEW_KEYS = ['review1', 'review2', 'review3']

function TestimonialCard({
  reviewKey,
  index,
}: {
  reviewKey: string
  index: number
}) {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <div
      ref={ref}
      className={`rounded-3xl p-8 bg-white border border-gray-100 hover:shadow-lg transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-gray-600 leading-relaxed text-sm mb-6">
        &ldquo;{t(`testimonials.${reviewKey}.text`)}&rdquo;
      </p>
      <div>
        <p className="text-sm font-semibold text-gray-900">{t(`testimonials.${reviewKey}.author`)}</p>
        <p className="text-xs text-gray-400 mt-1">{t(`testimonials.${reviewKey}.location`)}</p>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            {t('testimonials.badge')}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            {t('testimonials.title')}
            <span className="text-blue-600">{t('testimonials.titleHighlight')}</span>
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-base">
            {t('testimonials.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEW_KEYS.map((key, i) => (
            <TestimonialCard key={key} reviewKey={key} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

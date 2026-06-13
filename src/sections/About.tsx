import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useLanguage } from '@/i18n/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <section id="about" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-5xl mx-auto px-5">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center overflow-hidden">
              <div className="text-center px-8">
                <div className="w-20 h-20 rounded-full bg-white shadow-md mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">🧳</span>
                </div>
                <p className="text-sm text-gray-400 font-medium">{t('about.badge')}</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100/60 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
              {t('about.badge')}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-6">
              {t('about.title')}
              <span className="text-blue-600">{t('about.titleHighlight')}</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              {t('about.description')}
            </p>

            {/* Highlights */}
            <div className="space-y-3 mb-8">
              {['highlight1', 'highlight2', 'highlight3', 'highlight4'].map((key) => (
                <div key={key} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <span className="text-sm text-gray-700 font-medium">{t(`about.${key}`)}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-400 italic">
              {t('about.promise')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

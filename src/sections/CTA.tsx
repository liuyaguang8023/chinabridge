import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Button } from '@/components/ui/button'
import { ArrowRight, Mail } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

export default function CTA() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.15)

  return (
    <section id="cta" className="py-24 lg:py-32 bg-blue-600 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl -translate-x-1/3 translate-y-1/2" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            {t('cta.title')}
            <span className="text-blue-200">{t('cta.titleHighlight')}</span>
          </h2>
          <p className="text-blue-100/80 text-lg leading-relaxed mb-10 max-w-lg mx-auto">
            {t('cta.description')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:ygliu8023@gmail.com">
              <Button
                size="lg"
                className="rounded-full bg-white hover:bg-gray-50 text-blue-600 text-base px-10 h-14 shadow-xl shadow-blue-700/30"
              >
                <Mail className="mr-2 h-5 w-5" />
                {t('cta.button')} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
          <p className="mt-6 text-blue-200/60 text-sm flex items-center justify-center gap-4">
            <a href="https://x.com/liuyaguang0324" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              X @liuyaguang0324
            </a>
            <span className="text-blue-300/30">|</span>
            <span>{t('cta.whatsapp')}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

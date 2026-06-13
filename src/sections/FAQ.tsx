import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useLanguage } from '@/i18n/LanguageContext'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQ_ITEMS = [
  {
    key: 'q1',
    questionKey: 'faq.q1.question',
    answerKey: 'faq.q1.answer',
  },
  {
    key: 'q2',
    questionKey: 'faq.q2.question',
    answerKey: 'faq.q2.answer',
  },
  {
    key: 'q3',
    questionKey: 'faq.q3.question',
    answerKey: 'faq.q3.answer',
  },
  {
    key: 'q4',
    questionKey: 'faq.q4.question',
    answerKey: 'faq.q4.answer',
  },
  {
    key: 'q5',
    questionKey: 'faq.q5.question',
    answerKey: 'faq.q5.answer',
  },
  {
    key: 'q6',
    questionKey: 'faq.q6.question',
    answerKey: 'faq.q6.answer',
  },
]

function FAQItem({ questionKey, answerKey, index }: { questionKey: string; answerKey: string; index: number }) {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <div
      ref={ref}
      className={`border border-gray-100 rounded-2xl overflow-hidden transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-base font-medium text-gray-900 pr-4">{t(questionKey)}</span>
        <ChevronDown
          className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">
          {t(answerKey)}
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-3xl mx-auto px-5">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            {t('faq.badge')}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            {t('faq.title')}
            <span className="text-blue-600">{t('faq.titleHighlight')}</span>
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={item.key} questionKey={item.questionKey} answerKey={item.answerKey} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

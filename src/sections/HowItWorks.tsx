import { useScrollReveal } from '@/hooks/useScrollReveal'
import { CalendarCheck, FileCheck, Headphones } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: CalendarCheck,
    title: 'Book a consultation',
    desc: 'Tell me where you\'re going, what you need, and what worries you. I\'ll assess your situation and quote a fair price.',
  },
  {
    number: '02',
    icon: FileCheck,
    title: 'Get your custom plan',
    desc: 'I deliver a personalized strategy — visa roadmap, booking recommendations, food picks, and emergency contacts.',
  },
  {
    number: '03',
    icon: Headphones,
    title: 'Travel with backup',
    desc: 'Land prepared. I stay reachable throughout your trip for real-time help — payment issues, directions, medical needs.',
  },
]

function StepCard({
  number,
  icon: Icon,
  title,
  desc,
  index,
  isLast,
}: {
  number: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  desc: string
  index: number
  isLast: boolean
}) {
  const { ref, isVisible } = useScrollReveal(0.15)

  return (
    <div
      ref={ref}
      className={`relative flex flex-col items-center text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Connector line */}
      {!isLast && (
        <div className="absolute top-12 left-[calc(50%+80px)] w-[calc(100%-160px)] h-[1px] bg-gradient-to-r from-gray-200 to-transparent hidden lg:block" />
      )}

      <div className="w-24 h-24 rounded-full bg-white border border-gray-100 shadow-lg shadow-gray-100/50 flex items-center justify-center mb-6 relative z-10">
        <Icon className="h-10 w-10 text-blue-600" />
      </div>

      <span className="text-xs font-bold tracking-widest text-blue-600/40 mb-3">
        {number}
      </span>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{desc}</p>
    </div>
  )
}

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal(0.05)

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            How It Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Simple,{' '}
            <span className="text-blue-600">transparent</span> process
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-base">
            No subscriptions. No hidden fees. You pay for the expertise you need.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 lg:gap-12">
          {STEPS.map((s, i) => (
            <StepCard
              key={s.number}
              {...s}
              index={i}
              isLast={i === STEPS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

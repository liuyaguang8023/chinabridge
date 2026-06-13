import { useScrollReveal } from '@/hooks/useScrollReveal'
import { MapPin, Users, Calendar } from 'lucide-react'

const STATS = [
  { icon: Users, value: '200+', label: 'Travelers helped' },
  { icon: MapPin, value: '50+', label: 'Cities covered' },
  { icon: Calendar, value: '8+', label: 'Years in China' },
]

export default function About() {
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
                <p className="text-sm text-gray-400 font-medium">Your photo here</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100/60 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-6">
              A local who speaks{' '}
              <span className="text-blue-600">your language</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Hi, I'm <strong className="text-gray-800">Leo</strong>. I've spent
              over 8 years living and working across China — from the tech hubs
              of Shenzhen to the tea houses of Chengdu. Fluent in English and
              Mandarin, I bridge the gap between travelers and the real China
              most never get to see.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              I started ChinaBridge because I saw too many travelers struggle with
              language barriers, confusing apps, and cookie-cutter tours. My goal
              is simple: make your China trip feel effortless.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="text-center p-4 rounded-2xl bg-white border border-gray-100"
                >
                  <s.icon className="h-5 w-5 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

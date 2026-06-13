import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'Leo made our first trip to China absolutely seamless. From the moment we landed in Beijing, everything was arranged — SIM cards, hotel, even a local guide for the Great Wall. We would have been lost without him.',
    name: 'Sarah & James Mitchell',
    role: 'Travelers from Australia',
    rating: 5,
  },
  {
    quote:
      'I was nervous about a business trip to Shenzhen. Leo handled my visa, booked my meetings, and even joined as an interpreter. Professional, reliable, and genuinely cares about your experience.',
    name: 'Marcus Chen',
    role: 'Tech Entrepreneur, Singapore',
    rating: 5,
  },
  {
    quote:
      'We wanted to see the real China, not just tourist spots. Leo designed an itinerary that took us through Chengdu, Lijiang, and Shanghai — tea farms, night markets, local restaurants. It was the trip of a lifetime.',
    name: 'Elena & Diego Rossi',
    role: 'Travelers from Italy',
    rating: 5,
  },
]

function TestimonialCard({
  quote,
  name,
  role,
  index,
}: {
  quote: string
  name: string
  role: string
  index: number
}) {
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
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <p className="text-sm font-semibold text-gray-900">{name}</p>
        <p className="text-xs text-gray-400 mt-1">{role}</p>
      </div>
    </div>
  )
}

export default function Testimonials() {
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
            Traveler Stories
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Don't take my word for it
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-base">
            Real experiences from people who trusted me with their China
            adventure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} {...t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

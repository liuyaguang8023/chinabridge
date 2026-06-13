import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-amber-50/40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center pt-20">
        <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-6 animate-fade-in">
          Your China Journey Starts Here
        </p>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-6 animate-fade-in-delay-1">
          Navigate China
          <br />
          <span className="text-blue-600">with Confidence</span>
        </h1>

        <p className="max-w-xl mx-auto text-lg sm:text-xl text-gray-500 leading-relaxed mb-10 animate-fade-in-delay-2">
          Paid one-on-one consulting for your China trip. Visa strategy, smart booking,
          local food, emergency backup — expert advice without the agency markup.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-3">
          <a href="#cta">
            <Button
              size="lg"
              className="rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base px-8 h-12 shadow-lg shadow-blue-600/20"
            >
              Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
          <a href="#services">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-gray-200 text-gray-700 hover:bg-gray-50 text-base px-8 h-12"
            >
              See Services
            </Button>
          </a>
        </div>

        <p className="mt-8 text-xs text-gray-400 animate-fade-in-delay-3">
          Trusted by 200+ travelers from 30+ countries
        </p>
      </div>
    </section>
  )
}

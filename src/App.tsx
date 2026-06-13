import { LanguageProvider } from '@/i18n/LanguageContext'
import Nav from '@/sections/Nav'
import Hero from '@/sections/Hero'
import Services from '@/sections/Services'
import HowItWorks from '@/sections/HowItWorks'
import About from '@/sections/About'
import Testimonials from '@/sections/Testimonials'
import CTA from '@/sections/CTA'
import Footer from '@/sections/Footer'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-gray-900 antialiased">
        <Nav />
        <main>
          <Hero />
          <Services />
          <HowItWorks />
          <About />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App

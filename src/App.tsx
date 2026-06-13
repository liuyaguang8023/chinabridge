import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from '@/i18n/LanguageContext'
import Nav from '@/sections/Nav'
import Hero from '@/sections/Hero'
import Services from '@/sections/Services'
import Pricing from '@/sections/Pricing'
import HowItWorks from '@/sections/HowItWorks'
import About from '@/sections/About'
import Testimonials from '@/sections/Testimonials'
import FAQ from '@/sections/FAQ'
import CTA from '@/sections/CTA'
import Footer from '@/sections/Footer'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import TermsOfService from '@/pages/TermsOfService'
import './App.css'

function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <HowItWorks />
        <About />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App

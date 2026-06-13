import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

const LINKS = [
  { key: 'services', href: '#services' },
  { key: 'pricing', href: '#pricing' },
  { key: 'howItWorks', href: '#how-it-works' },
  { key: 'about', href: '#about' },
  { key: 'testimonials', href: '#testimonials' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight text-gray-900">
          China<span className="text-blue-600">Bridge</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              {t(`nav.${l.key}`)}
            </a>
          ))}
          
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-200 rounded-full hover:border-gray-300 transition-all"
          >
            <Globe className="h-3.5 w-3.5" />
            {language === 'en' ? '中文' : 'EN'}
          </button>

          <a href="#cta">
            <Button size="sm" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white">
              {t('nav.getStarted')}
            </Button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 pb-6 pt-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              {t(`nav.${l.key}`)}
            </a>
          ))}
          
          {/* Mobile Language Switcher */}
          <button
            onClick={() => {
              toggleLanguage()
              setMobileOpen(false)
            }}
            className="flex items-center gap-2 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Globe className="h-4 w-4" />
            {language === 'en' ? '切换到中文' : 'Switch to English'}
          </button>

          <a href="#cta" onClick={() => setMobileOpen(false)}>
            <Button className="mt-3 w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white">
              {t('nav.getStarted')}
            </Button>
          </a>
        </div>
      )}
    </nav>
  )
}

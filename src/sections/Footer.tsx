import { Mail } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

const FOOTER_LINKS = {
  services: ['visa', 'stay', 'itinerary', 'food', 'emergency'],
  company: ['about', 'testimonials', 'contact'],
  legal: ['privacy', 'terms'],
}

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gray-950 text-gray-400 py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="text-xl font-bold tracking-tight text-white inline-block mb-4">
              China<span className="text-blue-400">Bridge</span>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
              {t('footer.description')}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <a href="mailto:ygliu8023@gmail.com" className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
                <Mail className="h-4 w-4" /> ygliu8023@gmail.com
              </a>
              <a
                href="https://x.com/liuyaguang0324"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-gray-300 transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                @liuyaguang0324
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{t(`footer.${title}`)}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    {l === 'privacy' ? (
                      <a
                        href="/privacy-policy.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {t(`footer.${l}`)}
                      </a>
                    ) : l === 'terms' ? (
                      <a
                        href="/terms-of-service.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {t(`footer.${l}`)}
                      </a>
                    ) : (
                      <a
                        href="#"
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {t(`services.${l}.title`)}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}

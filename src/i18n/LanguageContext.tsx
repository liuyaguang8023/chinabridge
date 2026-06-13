import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import en from './locales/en.json'
import zh from './locales/zh.json'

type Language = 'en' | 'zh'

const translations = { en, zh }

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('chinabridge-language')
    return (saved === 'en' || saved === 'zh') ? saved : 'en'
  })

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en')
  }

  const t = (key: string): string => {
    const keys = key.split('.')
    let value: any = translations[language]
    for (const k of keys) {
      value = value?.[k]
      if (value === undefined) return key
    }
    return value || key
  }

  useEffect(() => {
    localStorage.setItem('chinabridge-language', language)
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

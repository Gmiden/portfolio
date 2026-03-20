import { useMemo, useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import SkillsSection from './components/sections/SkillsSection'
import ProjectsSection from './components/sections/ProjectsSection'
import ArticlesSection from './components/sections/ArticlesSection'
import ExperienceSection from './components/sections/ExperienceSection'
import CertificationsSection from './components/sections/CertificationsSection'
import ProfileSection from './components/sections/ProfileSection'
import ContactSection from './components/sections/ContactSection'
import { translations } from './i18n/translations'

export default function App() {
  const [language, setLanguage] = useState('en')
  const t = useMemo(() => translations[language], [language])
  const isRtl = language === 'ar'

  return (
      <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-950 text-slate-100">
        <Header t={t} language={language} onLanguageChange={setLanguage} />
        <main>
          <HeroSection t={t} />
          <AboutSection t={t} />
          <SkillsSection t={t} />
          <ProjectsSection t={t} />
          <ArticlesSection t={t} />
          <ExperienceSection t={t} />
          <CertificationsSection t={t} />
          <ProfileSection t={t} />
          <ContactSection t={t} />
        </main>
      </div>
  )
}
import { useMemo, useState } from 'react'
import Header from './components/Header'
import AboutSection from './components/sections/AboutSection'
import ArticlesSection from './components/sections/ArticlesSection'
import CertificationsSection from './components/sections/CertificationsSection'
import ContactSection from './components/sections/ContactSection'
import ExperienceSection from './components/sections/ExperienceSection'
import HeroSection from './components/sections/HeroSection'
import ProfileSection from './components/sections/ProfileSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import { usePortfolioData } from './hooks/usePortfolioData'
import { translations } from './i18n/translations'

export default function App() {
    const [language, setLanguage] = useState('en')
    const t = useMemo(() => translations[language], [language])
    const isRtl = language === 'ar'

    const { profile, projects, experiences, certifications, articles, loading, error } =
        usePortfolioData()

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 p-8 text-slate-100">
                Loading portfolio...
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-950 p-8 text-red-400">
                Failed to load portfolio data.
            </div>
        )
    }

    return (
        <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-950 text-slate-100">
            <Header t={t} language={language} onLanguageChange={setLanguage} />
            <main>
                <HeroSection t={t} profile={profile} />
                <AboutSection t={t} />
                <SkillsSection t={t} />
                <ProjectsSection t={t} projects={projects} />
                <ArticlesSection t={t} articles={articles} />
                <ExperienceSection t={t} experiences={experiences} />
                <CertificationsSection t={t} certifications={certifications} />
                <ProfileSection t={t} profile={profile} />
                <ContactSection t={t} profile={profile} />
            </main>
        </div>
    )
}
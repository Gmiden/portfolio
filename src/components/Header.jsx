import LanguageSwitcher from './LanguageSwitcher'

const sectionIds = ['about', 'skills', 'projects', 'articles', 'experience', 'certifications', 'profile', 'contact']

export default function Header({ t, language, onLanguageChange }) {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
                <div>
                    <h1 className="text-xl font-bold tracking-tight">{t.hero.fullName}</h1>
                    <p className="text-sm text-slate-400">{t.hero.role}</p>
                </div>

                <div className="flex items-center gap-4">
                    <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
                        {sectionIds.map((id) => (
                            <a key={id} href={`#${id}`} className="hover:text-white">
                                {t.nav[id]}
                            </a>
                        ))}
                    </nav>

                    <LanguageSwitcher value={language} onChange={onLanguageChange} />
                </div>
            </div>
        </header>
    )
}
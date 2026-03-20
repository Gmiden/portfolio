import profile from '../../assets/images/profile.jpg';

export default function HeroSection({ t }) {
    const stats = [
        { title: '10+', label: t.hero.years },
        { title: t.hero.fullstackTitle, label: t.hero.fullstack },
        { title: t.hero.backendTitle, label: t.hero.backend },
        { title: t.hero.qualityTitle, label: t.hero.quality },
    ]

    return (
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.3fr_0.9fr] md:items-center">
            <div>
                <p className="mb-3 inline-block rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                    {t.hero.availability}
                </p>
                <h2 className="text-4xl font-bold leading-tight md:text-5xl">{t.hero.title}</h2>
                <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">{t.hero.description}</p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <a
                        href="#projects"
                        className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-slate-950 shadow-lg hover:opacity-90"
                    >
                        {t.hero.viewProjects}
                    </a>
                    <a
                        href="#contact"
                        className="rounded-2xl border border-slate-700 px-5 py-3 text-sm font-medium text-white hover:bg-slate-900"
                    >
                        {t.hero.contactMe}
                    </a>
                </div>
            </div>

            <div className="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-2xl">
                <div className="rounded-[1.5rem] border border-slate-800 bg-slate-900 p-5">
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-5 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-slate-800 text-sm text-slate-400">
                            <img
                                src={profile}
                                alt="Belgacem Gmiden"
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none'
                                    e.currentTarget.parentElement.append(t.hero.photoFallback)
                                }}
                            />
                        </div>
                        <h3 className="text-2xl font-semibold">Belgacem Gmiden</h3>
                        <p className="mt-2 text-sm text-slate-400">{t.hero.stack}</p>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                        {stats.map((stat) => (
                            <div key={stat.title + stat.label} className="rounded-2xl bg-slate-800 p-4">
                                <p className="text-2xl font-bold">{stat.title}</p>
                                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
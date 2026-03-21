import SectionBlock from '../layout/SectionBlock'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Panel from '../ui/Panel'
import StatCard from '../ui/StatCard'

export default function HeroSection({ t, profile }) {
    const stats = [
        { title: '10+', label: t.hero.years },
        { title: t.hero.fullstackTitle, label: t.hero.fullstack },
        { title: t.hero.backendTitle, label: t.hero.backend },
        { title: t.hero.qualityTitle, label: t.hero.quality },
    ]

    return (
        <SectionBlock large>
            <div className="grid gap-10 md:grid-cols-[1.3fr_0.9fr] md:items-center">
                <div>
                    <p className="mb-3 inline-block rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                        {profile?.availability || t.hero.availability}
                    </p>

                    <h2 className="text-4xl font-bold leading-tight md:text-5xl">{t.hero.title}</h2>

                    <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
                        {profile?.description || t.hero.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Button href="#projects">{t.hero.viewProjects}</Button>
                        <Button href="#contact" variant="secondary">
                            {t.hero.contactMe}
                        </Button>
                    </div>
                </div>

                <Card className="bg-gradient-to-br from-slate-900 to-slate-950 p-6">
                    <Panel className="p-5">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-5 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-slate-800 text-sm text-slate-400">
                                <img
                                    src={profile?.photo || '/profile.jpg'}
                                    alt={profile?.fullName || 'Profile'}
                                    className="h-full w-full object-cover"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none'
                                        e.currentTarget.parentElement.append(t.hero.photoFallback)
                                    }}
                                />
                            </div>

                            <h3 className="text-2xl font-semibold">{profile?.fullName}</h3>
                            <p className="mt-2 text-sm text-slate-400">{profile?.stack || t.hero.stack}</p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            {stats.map((stat) => (
                                <StatCard key={stat.title + stat.label} title={stat.title} label={stat.label} />
                            ))}
                        </div>
                    </Panel>
                </Card>
            </div>
        </SectionBlock>
    )
}
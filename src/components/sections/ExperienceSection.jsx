import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Card from '../ui/Card'
import MetaBadges from '../ui/MetaBadges'
import TechStackList from '../ui/TechStackList'
import { experiences } from '../../data/portfolioData'

export default function ExperienceSection({ t }) {
    return (
        <SectionBlock id="experience">
            <SectionHeading title={t.experience.title} description={t.experience.description} />

            <div className="mt-8 grid gap-6">
                {experiences.map((experience) => (
                    <Card key={experience.client + experience.period} className="p-6 md:p-8">
                        <div className="grid gap-6 md:grid-cols-[120px_1fr] md:items-start">
                            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-slate-800 text-xs text-slate-400">
                                <img
                                    src={experience.logo}
                                    alt={`${experience.client} logo`}
                                    className="h-full w-full object-contain p-3"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none'
                                        e.currentTarget.parentElement.append(t.experience.logoFallback)
                                    }}
                                />
                            </div>

                            <div>
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <h4 className="text-xl font-semibold">{experience.client}</h4>
                                        <p className="mt-1 text-sm text-slate-400">{experience.role}</p>
                                    </div>

                                    <MetaBadges
                                        items={[
                                            `${t.experience.period}: ${experience.period}`,
                                            `${t.experience.type}: ${experience.type}`,
                                            `${t.experience.users}: ${experience.users}`,
                                            `${t.experience.domain}: ${experience.domain}`,
                                        ]}
                                    />
                                </div>

                                <p className="mt-4 text-sm leading-7 text-slate-300">{experience.mission}</p>

                                <div className="mt-5">
                                    <p className="mb-3 text-sm font-medium text-slate-400">{t.experience.techStack}</p>
                                    <TechStackList items={experience.tech} />
                                </div>

                                <div className="mt-5">
                                    <p className="mb-3 text-sm font-medium text-slate-400">{t.experience.achievements}</p>
                                    <ul className="space-y-2 text-sm leading-7 text-slate-300">
                                        {experience.achievements.map((achievement) => (
                                            <li key={achievement} className="rounded-xl bg-slate-800/70 px-4 py-2">
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </SectionBlock>
    )
}
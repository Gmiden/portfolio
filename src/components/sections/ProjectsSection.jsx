import Section from '../Section'
import { projects } from '../../data/portfolioData'

export default function ProjectsSection({ t }) {
    return (
        <Section id="projects" title={t.projects.title} description={t.projects.description}>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((project) => (
                    <article
                        key={project.title}
                        className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-xl transition-transform hover:-translate-y-1"
                    >
                        <h4 className="text-xl font-semibold">{project.title}</h4>
                        <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            {project.tech.map((item) => (
                                <span key={item} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                  {item}
                </span>
                            ))}
                        </div>
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-6 inline-block rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                        >
                            {t.projects.github}
                        </a>
                    </article>
                ))}
            </div>
        </Section>
    )
}
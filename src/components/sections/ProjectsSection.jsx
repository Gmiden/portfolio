import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Button from '../ui/Button'
import Card from '../ui/Card'
import TechStackList from '../ui/TechStackList'

export default function ProjectsSection({ t, projects = [] }) {
    return (
        <SectionBlock id="projects">
            <SectionHeading title={t.projects.title} description={t.projects.description} />

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((project) => (
                    <Card key={project.title} interactive className="p-6">
                        <h4 className="text-xl font-semibold">{project.title}</h4>
                        <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>

                        <div className="mt-5">
                            <TechStackList items={project.tech} />
                        </div>

                        <Button
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            variant="secondary"
                            className="mt-6 inline-flex"
                        >
                            {t.projects.github}
                        </Button>
                    </Card>
                ))}
            </div>
        </SectionBlock>
    )
}
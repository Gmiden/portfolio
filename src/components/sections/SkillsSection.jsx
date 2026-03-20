import Section from '../Section'
import { skills } from '../../data/portfolioData'

export default function SkillsSection({ t }) {
    return (
        <Section id="skills" title={t.skills.title}>
            <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200"
                    >
            {skill}
          </span>
                ))}
            </div>
        </Section>
    )
}
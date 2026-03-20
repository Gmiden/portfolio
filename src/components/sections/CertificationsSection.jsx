import Section from '../Section'
import { certifications } from '../../data/portfolioData'

export default function CertificationsSection({ t }) {
    const statusMap = {
        planned: t.certifications.planned,
        inProgress: t.certifications.inProgress,
        completed: t.certifications.completed,
    }

    return (
        <Section id="certifications" title={t.certifications.title} description={t.certifications.description}>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {certifications.map((certification) => (
                    <article key={certification.title} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-xl">
                        <p className="text-sm text-slate-400">
                            {t.certifications.issuer}: {certification.issuer}
                        </p>
                        <h4 className="mt-2 text-xl font-semibold">{certification.title}</h4>
                        <div className="mt-5 space-y-2 text-sm text-slate-300">
                            <p>
                                <span className="text-slate-400">{t.certifications.date}:</span> {certification.date}
                            </p>
                            <p>
                                <span className="text-slate-400">{t.certifications.status}:</span> {statusMap[certification.status]}
                            </p>
                        </div>
                        <a
                            href={certification.credentialUrl}
                            className="mt-6 inline-block rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                        >
                            {t.certifications.credential}
                        </a>
                    </article>
                ))}
            </div>
        </Section>
    )
}
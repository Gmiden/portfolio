import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Button from '../ui/Button'
import Card from '../ui/Card'
import TechStackList from '../ui/TechStackList'

export default function CertificationsSection({ t, certifications = [] }) {
    const statusMap = {
        planned: t.certifications.planned,
        inProgress: t.certifications.inProgress,
        completed: t.certifications.completed,
    }

    return (
        <SectionBlock id="certifications">
            <SectionHeading
                title={t.certifications.title}
                description={t.certifications.description}
            />

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {certifications.map((certification) => (
                    <Card key={certification.title} className="p-6">
                        <p className="text-sm text-slate-400">
                            {t.certifications.issuer}: {certification.issuer}
                        </p>

                        <h4 className="mt-2 text-xl font-semibold">{certification.title}</h4>

                        <div className="mt-5 space-y-2 text-sm text-slate-300">
                            <p>
                                <span className="text-slate-400">{t.certifications.date}:</span> {certification.date}
                            </p>
                            <p>
                                <span className="text-slate-400">{t.certifications.status}:</span>{' '}
                                {statusMap[certification.status]}
                            </p>
                        </div>

                        {certification.tech?.length > 0 && (
                            <div className="mt-5">
                                <TechStackList items={certification.tech} />
                            </div>
                        )}

                        <Button href={certification.credentialUrl} variant="secondary" className="mt-6 inline-flex">
                            {t.certifications.credential}
                        </Button>
                    </Card>
                ))}
            </div>
        </SectionBlock>
    )
}
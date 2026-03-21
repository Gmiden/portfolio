import Button from '../ui/Button'
import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Card from '../ui/Card'

export default function ContactSection({ t, profile }) {
    return (
        <SectionBlock id="contact" large>
            <Card className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 text-center md:p-10">
                <SectionHeading title={t.contact.title} description={t.contact.description} centered />

                <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-3">
                    <Button href={profile?.github} target="_blank" rel="noreferrer" variant="secondary">
                        {t.contact.github}
                    </Button>
                    <Button href={profile?.linkedin} target="_blank" rel="noreferrer" variant="secondary">
                        {t.contact.linkedin}
                    </Button>
                    <Button href={`mailto:${profile?.email || ''}`}>{t.contact.email}</Button>
                </div>

                <p className="mt-6 text-sm text-slate-500">{t.contact.note}</p>
            </Card>
        </SectionBlock>
    )
}
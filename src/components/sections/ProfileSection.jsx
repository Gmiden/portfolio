import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Badge from '../ui/Badge'
import Card from '../ui/Card'
import { languages, hobbies } from '../../data/portfolioData'

export default function ProfileSection({ t }) {
    return (
        <SectionBlock id="profile">
            <SectionHeading title={t.profile.title} />

            <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Card className="p-8">
                    <h4 className="text-2xl font-semibold">{t.profile.languagesTitle}</h4>
                    <div className="mt-5 flex flex-wrap gap-3">
                        {languages.map((language) => (
                            <Badge key={language}>{language}</Badge>
                        ))}
                    </div>
                </Card>

                <Card className="p-8">
                    <h4 className="text-2xl font-semibold">{t.profile.hobbiesTitle}</h4>
                    <div className="mt-5 flex flex-wrap gap-3">
                        {hobbies.map((hobby) => (
                            <Badge key={hobby}>{hobby}</Badge>
                        ))}
                    </div>
                    <p className="mt-5 text-sm leading-7 text-slate-400">{t.profile.hobbiesDescription}</p>
                </Card>
            </div>
        </SectionBlock>
    )
}
import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import {skills} from "../../data/portfolioData.jsx";

export default function SkillsSection({ t }) {
    return (
        <SectionBlock id="skills">
            <SectionHeading title={t.skills.title} />

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {skills.map((group) => (
                    <Card key={group.theme} className="p-6">
                        <h4 className="text-xl font-semibold">{group.theme}</h4>

                        <div className="mt-5 flex flex-wrap gap-3">
                            {group.items.map((item) => (
                                <Badge key={item}>{item}</Badge>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </SectionBlock>
    )
}
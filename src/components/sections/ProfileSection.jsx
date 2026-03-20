import { languages, hobbies } from '../../data/portfolioData'
import Section from "../Section.jsx";

export default function ProfileSection({ t }) {
    return (
        <Section id="profile" title={t.profile.title}>
            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8">
                    <h4 className="text-2xl font-semibold">{t.profile.languagesTitle}</h4>
                    <div className="mt-5 flex flex-wrap gap-3">
                        {languages.map((language) => (
                            <span key={language} className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200">
                {language}
              </span>
                        ))}
                    </div>
                </div>

                <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8">
                    <h4 className="text-2xl font-semibold">{t.profile.hobbiesTitle}</h4>
                    <div className="mt-5 flex flex-wrap gap-3">
                        {hobbies.map((hobby) => (
                            <span key={hobby} className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200">
                {hobby}
              </span>
                        ))}
                    </div>
                    <p className="mt-5 text-sm leading-7 text-slate-400">{t.profile.hobbiesDescription}</p>
                </div>
            </div>
        </Section>
    )
}
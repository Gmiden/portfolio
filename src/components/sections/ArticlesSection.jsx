import Section from '../Section'
import { articles } from '../../data/portfolioData'

export default function ArticlesSection({ t }) {
    return (
        <Section id="articles" title={t.articles.title} description={t.articles.description}>
            <div className="grid gap-6">
                {articles.map((article) => (
                    <article key={article.title} className="rounded-[1.5rem] border border-slate-800 bg-slate-900 p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-medium text-slate-400">{t.articles.status}</p>
                                <h4 className="mt-1 text-xl font-semibold">{article.title}</h4>
                            </div>
                            <a
                                href={article.link}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                            >
                                {t.articles.medium}
                            </a>
                        </div>
                        <p className="mt-4 text-sm leading-7 text-slate-300">{article.description}</p>
                    </article>
                ))}
            </div>
        </Section>
    )
}
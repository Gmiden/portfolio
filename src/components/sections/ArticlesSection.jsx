import SectionBlock from '../layout/SectionBlock'
import SectionHeading from '../layout/SectionHeading'
import Button from '../ui/Button'
import Card from '../ui/Card'

export default function ArticlesSection({ t, articles = [] }) {
    return (
        <SectionBlock id="articles">
            <SectionHeading title={t.articles.title} description={t.articles.description} />

            <div className="mt-8 grid gap-6">
                {articles.map((article) => (
                    <Card key={article.title} className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-medium text-slate-400">{t.articles.status}</p>
                                <h4 className="mt-1 text-xl font-semibold">{article.title}</h4>
                            </div>

                            <Button
                                href={article.link}
                                target="_blank"
                                rel="noreferrer"
                                variant="secondary"
                            >
                                {t.articles.medium}
                            </Button>
                        </div>

                        <p className="mt-4 text-sm leading-7 text-slate-300">{article.description}</p>
                    </Card>
                ))}
            </div>
        </SectionBlock>
    )
}
export default function AboutSection({ t }) {
    return (
        <section id="about" className="mx-auto max-w-6xl px-6 py-8">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 md:p-10">
                <h3 className="text-2xl font-semibold">{t.about.title}</h3>
                <p className="mt-4 max-w-3xl leading-8 text-slate-300">{t.about.description}</p>
            </div>
        </section>
    )
}
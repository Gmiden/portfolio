export default function ContactSection({ t }) {
    return (
        <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
            <div className="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 text-center md:p-10">
                <h3 className="text-2xl font-semibold">{t.contact.title}</h3>
                <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">{t.contact.description}</p>

                <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-3">
                    <a
                        href="https://github.com/Gmiden"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-sm font-medium text-white hover:bg-slate-800"
                    >
                        {t.contact.github}
                    </a>
                    <a
                        href="https://www.linkedin.com/in/belgacem-gmiden/"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-sm font-medium text-white hover:bg-slate-800"
                    >
                        {t.contact.linkedin}
                    </a>
                    <a
                        href="mailto:gmiden.belgacem@gmail.com"
                        className="rounded-2xl bg-white px-5 py-4 text-sm font-medium text-slate-950 hover:opacity-90"
                    >
                        {t.contact.email}
                    </a>
                </div>

                <p className="mt-6 text-sm text-slate-500">{t.contact.note}</p>
            </div>
        </section>
    )
}
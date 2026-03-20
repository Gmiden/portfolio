function cn(...classes) {
    return classes.filter(Boolean).join(' ')
}

export default function Section({ id, title, description, children, centered = false }) {
    return (
        <section id={id} className="mx-auto max-w-6xl px-6 py-12">
            <div className={cn(centered && 'text-center')}>
                <h3 className="text-2xl font-semibold">{title}</h3>
                {description ? (
                    <p className={cn('mt-2 text-slate-400', centered ? 'mx-auto max-w-2xl' : 'max-w-2xl')}>
                        {description}
                    </p>
                ) : null}
            </div>
            <div className="mt-8">{children}</div>
        </section>
    )
}
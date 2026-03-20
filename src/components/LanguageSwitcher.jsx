function cn(...classes) {
    return classes.filter(Boolean).join(' ')
}

export default function LanguageSwitcher({ value, onChange }) {
    const options = [
        { code: 'en', label: 'EN' },
        { code: 'fr', label: 'FR' },
        { code: 'ar', label: 'AR' },
    ]

    return (
        <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 p-1">
            {options.map((option) => (
                <button
                    key={option.code}
                    type="button"
                    onClick={() => onChange(option.code)}
                    className={cn(
                        'rounded-full px-3 py-1.5 text-xs font-medium transition',
                        value === option.code ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-slate-800',
                    )}
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}
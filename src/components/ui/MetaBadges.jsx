import Badge from './Badge'

export default function MetaBadges({ items }) {
    return (
        <div className="flex flex-wrap gap-2 text-xs">
            {items.map((item) => (
                <Badge key={item} className="px-3 py-1 text-slate-300">
                    {item}
                </Badge>
            ))}
        </div>
    )
}
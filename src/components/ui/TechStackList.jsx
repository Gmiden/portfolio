import Badge from './Badge'

export default function TechStackList({ items }) {
    return (
        <div className="flex flex-wrap gap-2">
            {items.map((item) => (
                <Badge key={item} variant="tech">
                    {item}
                </Badge>
            ))}
        </div>
    )
}
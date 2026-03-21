import Card from './Card'

export default function StatCard({ title, label }) {
    return (
        <Card className="rounded-2xl border-0 bg-slate-800 p-4 shadow-none">
            <p className="text-2xl font-bold">{title}</p>
            <p className="mt-1 text-sm text-slate-400">{label}</p>
        </Card>
    )
}
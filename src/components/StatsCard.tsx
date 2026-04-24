// components/StatsCard.tsx
interface Props {
    title: string;
    value: number;
}

export default function StatsCard({ title, value }: Props) {
    return (
        <div className="bg-zinc-800 p-4 rounded-2xl">
            <p className="text-zinc-400">{title}</p>
            <h2 className="text-2xl text-white font-bold">{value}</h2>
        </div>
    );
}
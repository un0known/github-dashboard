// components/RepoCard.tsx
interface Repo {
    name: string;
    description: string;
    stargazers_count: number;
    language: string;
}

export default function RepoCard({ repo }: { repo: Repo }) {
    return (
        <div className="bg-zinc-800 p-4 rounded-2xl">
            <h3 className="text-white font-semibold">{repo.name}</h3>
            <p className="text-zinc-400 text-sm">{repo.description}</p>

            <div className="flex justify-between mt-3 text-sm text-zinc-400">
                <span>⭐ {repo.stargazers_count}</span>
                <span>{repo.language}</span>
            </div>
        </div>
    );
}
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import StatsCard from "@/components/StatsCard";
import RepoCard from "@/components/RepoCard";
import { getUserData, getRepos } from "@/lib/github";

export default async function Home() {
  const user = await getUserData("octocat");
  const repos = await getRepos("octocat");
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-6 bg-zinc-900 min-h-screen">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatsCard title="Repos" value={user.public_repos} />
          <StatsCard title="Followers" value={user.followers} />
          <StatsCard title="Following" value={user.following} />
          <StatsCard title="Gists" value={user.public_gists} />
        </div>

        {/* Repo List */}
        <div className="grid grid-cols-3 gap-4">
          {repos.slice(0, 6).map((repo: any) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      </main>
    </div>
  );
}

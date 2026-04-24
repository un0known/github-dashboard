// types/github.ts
export interface GitHubUser {
    public_repos: number;
    followers: number;
    following: number;
    public_gists: number;
}

export interface Repo {
    id: number;
    name: string;
    description: string;
    stargazers_count: number;
    language: string;
}
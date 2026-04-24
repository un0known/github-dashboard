// lib/github.ts
export async function getUserData(username: string) {
    const res = await fetch(`https://api.github.com/users/${"un0known"}`, {
        next: { revalidate: 60 },
    });

    return res.json();
}

export async function getRepos(username: string) {
    const res = await fetch(
        `https://api.github.com/users/${username}/repos`,
        {
            next: { revalidate: 60 },
        }
    );

    return res.json();
}
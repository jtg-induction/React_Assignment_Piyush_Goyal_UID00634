export type GitHubUserSummary = {
    id: number;
    login: string;
    avatar_url: string;
    html_url: string;
};

export type GitHubUser = GitHubUserSummary & {
    name: string | null;
    bio: string | null;
    location: string | null;
    blog: string | null;
    email: string | null;
    public_repos: number;
    followers: number;
    following: number;
};

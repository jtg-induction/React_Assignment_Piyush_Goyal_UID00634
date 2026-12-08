import type { GitHubUser, GitHubUserSummary } from '@app-types';

const GITHUB_USERS_URL = 'https://api.github.com/users';
const GITHUB_SEARCH_USERS_URL = 'https://api.github.com/search/users';
const GITHUB_FOLLOWING_URL = 'https://api.github.com/user/following';

export type ConnectionType = 'followers' | 'following';

export interface SearchUsersResponse {
    total_count: number;
    items: GitHubUserSummary[];
}

export const fetchGitHubUser = async (
    username: string,
    token?: string | null,
): Promise<GitHubUser> => {
    let response: Response;

    try {
        response = await fetch(
            `${GITHUB_USERS_URL}/${encodeURIComponent(username.trim())}`,
            token
                ? {
                      headers: {
                          Authorization: `Bearer ${token.trim()}`,
                      },
                  }
                : undefined,
        );
    } catch {
        throw new Error(
            'Unable to connect to GitHub. Check your internet connection.',
        );
    }

    if (response.status === 404) {
        throw new Error(`User "${username.trim()}" was not found.`);
    }

    if (!response.ok) {
        throw new Error('Failed to fetch GitHub user. Please try again.');
    }

    return (await response.json()) as GitHubUser;
};

export const searchGitHubUsers = async (
    query: string,
    page: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<SearchUsersResponse> => {
    let response: Response;

    try {
        response = await fetch(
            `${GITHUB_SEARCH_USERS_URL}?q=${encodeURIComponent(query.trim())}&per_page=30&page=${page}`,
            {
                signal,
                headers: token
                    ? { Authorization: `Bearer ${token.trim()}` }
                    : undefined,
            },
        );
    } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
            throw err;
        }
        throw new Error(
            'Unable to connect to GitHub. Check your internet connection.',
        );
    }

    if (response.status === 403 || response.status === 429) {
        throw new Error(
            'GitHub search rate limit exceeded. Try again shortly.',
        );
    }

    if (!response.ok) {
        throw new Error('Failed to search GitHub users. Please try again.');
    }

    return (await response.json()) as SearchUsersResponse;
};

export const fetchUserConnections = async (
    username: string,
    type: ConnectionType,
    page: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<GitHubUserSummary[]> => {
    let response: Response;

    try {
        response = await fetch(
            `${GITHUB_USERS_URL}/${encodeURIComponent(username.trim())}/${type}?per_page=30&page=${page}`,
            {
                signal,
                headers: token
                    ? { Authorization: `Bearer ${token.trim()}` }
                    : undefined,
            },
        );
    } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
            throw err;
        }
        throw new Error(
            'Unable to connect to GitHub. Check your internet connection.',
        );
    }

    if (!response.ok) {
        throw new Error(`Failed to fetch ${type}. Please try again.`);
    }

    return (await response.json()) as GitHubUserSummary[];
};

export const followUser = async (
    username: string,
    token: string,
): Promise<void> => {
    let response: Response;

    try {
        response = await fetch(
            `${GITHUB_FOLLOWING_URL}/${encodeURIComponent(username.trim())}`,
            {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token.trim()}`,
                    'Content-Length': '0',
                },
            },
        );
    } catch {
        throw new Error(
            'Unable to connect to GitHub. Check your internet connection.',
        );
    }

    if (response.status === 403 || response.status === 404) {
        throw new Error(
            'Missing permission to follow users. Ensure your PAT has the "user:follow" scope.',
        );
    }

    if (!response.ok) {
        throw new Error('Failed to follow user. Please try again.');
    }
};

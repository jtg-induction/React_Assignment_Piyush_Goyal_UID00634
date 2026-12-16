import type { GitHubUser, GitHubUserSummary } from '@app-types';
import { GITHUB_API_BASE_URL } from '@constants';

const GITHUB_USERS_URL = `${GITHUB_API_BASE_URL}/users`;
const GITHUB_SEARCH_USERS_URL = `${GITHUB_API_BASE_URL}/search/users`;
const GITHUB_FOLLOWING_URL = `${GITHUB_API_BASE_URL}/user/following`;

export type ConnectionType = 'followers' | 'following';

export type SearchUsersResponse = {
    total_count: number;
    items: GitHubUserSummary[];
};

type RequestOptions = {
    token?: string | null;
    method?: string;
    headers?: Record<string, string>;
    signal?: AbortSignal;
    statusMessages?: Record<number, string>;
    fallbackError: string;
};

const requestGitHub = async <T>(
    url: string,
    {
        token,
        method,
        headers,
        signal,
        statusMessages,
        fallbackError,
    }: RequestOptions,
): Promise<T> => {
    let response: Response;

    try {
        response = await fetch(url, {
            method,
            signal,
            headers: {
                ...(token ? { Authorization: `Bearer ${token.trim()}` } : {}),
                ...headers,
            },
        });
    } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
            throw err;
        }
        throw new Error(
            'Unable to connect to GitHub. Check your internet connection.',
        );
    }

    if (!response.ok) {
        const mappedError = statusMessages?.[response.status];
        if (mappedError) {
            throw new Error(mappedError);
        }
        throw new Error(fallbackError);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return (await response.json()) as T;
};

export const fetchGitHubUser = (
    username: string,
    token?: string | null,
): Promise<GitHubUser> => {
    const trimmed = username.trim();

    return requestGitHub<GitHubUser>(
        `${GITHUB_USERS_URL}/${encodeURIComponent(trimmed)}`,
        {
            token,
            statusMessages: {
                404: `User "${trimmed}" was not found.`,
            },
            fallbackError: 'Failed to fetch GitHub user. Please try again.',
        },
    );
};

export const searchGitHubUsers = (
    query: string,
    page: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<SearchUsersResponse> => {
    const rateLimitMessage =
        'GitHub search rate limit exceeded. Try again shortly.';

    return requestGitHub<SearchUsersResponse>(
        `${GITHUB_SEARCH_USERS_URL}?q=${encodeURIComponent(query.trim())}&per_page=30&page=${page}`,
        {
            token,
            signal,
            statusMessages: {
                403: rateLimitMessage,
                429: rateLimitMessage,
            },
            fallbackError: 'Failed to search GitHub users. Please try again.',
        },
    );
};

export const fetchUserConnections = (
    username: string,
    type: ConnectionType,
    page: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<GitHubUserSummary[]> =>
    requestGitHub<GitHubUserSummary[]>(
        `${GITHUB_USERS_URL}/${encodeURIComponent(username.trim())}/${type}?per_page=30&page=${page}`,
        {
            token,
            signal,
            fallbackError: `Failed to fetch ${type}. Please try again.`,
        },
    );

export const followUser = (username: string, token: string): Promise<void> => {
    const permissionMessage =
        'Missing permission to follow users. Ensure your PAT has the "user:follow" scope.';

    return requestGitHub<void>(
        `${GITHUB_FOLLOWING_URL}/${encodeURIComponent(username.trim())}`,
        {
            token,
            method: 'PUT',
            headers: {
                'Content-Length': '0',
            },
            statusMessages: {
                403: permissionMessage,
                404: permissionMessage,
            },
            fallbackError: 'Failed to follow user. Please try again.',
        },
    );
};

export const fetchSuggestedUsers = (
    since: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<GitHubUserSummary[]> => {
    const rateLimitMessage =
        'GitHub API rate limit exceeded. Try again shortly.';

    return requestGitHub<GitHubUserSummary[]>(
        `${GITHUB_USERS_URL}?since=${since}&per_page=30`,
        {
            token,
            signal,
            statusMessages: {
                403: rateLimitMessage,
                429: rateLimitMessage,
            },
            fallbackError: 'Failed to load user suggestions. Please try again.',
        },
    );
};

import type { GitHubUser, GitHubUserSummary } from '@app-types';
import {
    GITHUB_API_DEFAULTS,
    GITHUB_API_ENDPOINTS,
    GITHUB_API_ERRORS,
} from '@constants';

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
        throw new Error(GITHUB_API_ERRORS.NETWORK);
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
        `${GITHUB_API_ENDPOINTS.USERS}/${encodeURIComponent(trimmed)}`,
        {
            token,
            statusMessages: {
                404: GITHUB_API_ERRORS.USER_NOT_FOUND(trimmed),
            },
            fallbackError: GITHUB_API_ERRORS.FETCH_USER,
        },
    );
};

export const searchGitHubUsers = (
    query: string,
    page: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<SearchUsersResponse> =>
    requestGitHub<SearchUsersResponse>(
        `${GITHUB_API_ENDPOINTS.SEARCH_USERS}?q=${encodeURIComponent(query.trim())}&per_page=${GITHUB_API_DEFAULTS.PER_PAGE}&page=${page}`,
        {
            token,
            signal,
            statusMessages: {
                403: GITHUB_API_ERRORS.SEARCH_RATE_LIMIT,
                429: GITHUB_API_ERRORS.SEARCH_RATE_LIMIT,
            },
            fallbackError: GITHUB_API_ERRORS.SEARCH_USERS,
        },
    );

export const fetchUserConnections = (
    username: string,
    type: ConnectionType,
    page: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<GitHubUserSummary[]> =>
    requestGitHub<GitHubUserSummary[]>(
        `${GITHUB_API_ENDPOINTS.USERS}/${encodeURIComponent(username.trim())}/${type}?per_page=${GITHUB_API_DEFAULTS.PER_PAGE}&page=${page}`,
        {
            token,
            signal,
            fallbackError: GITHUB_API_ERRORS.FETCH_CONNECTIONS(type),
        },
    );

export const followUser = (username: string, token: string): Promise<void> =>
    requestGitHub<void>(
        `${GITHUB_API_ENDPOINTS.FOLLOWING}/${encodeURIComponent(username.trim())}`,
        {
            token,
            method: 'PUT',
            headers: {
                'Content-Length': '0',
            },
            statusMessages: {
                403: GITHUB_API_ERRORS.FOLLOW_PERMISSION,
                404: GITHUB_API_ERRORS.FOLLOW_PERMISSION,
            },
            fallbackError: GITHUB_API_ERRORS.FOLLOW_USER,
        },
    );

export const fetchSuggestedUsers = (
    since: number,
    token?: string | null,
    signal?: AbortSignal,
): Promise<GitHubUserSummary[]> =>
    requestGitHub<GitHubUserSummary[]>(
        `${GITHUB_API_ENDPOINTS.USERS}?since=${since}&per_page=${GITHUB_API_DEFAULTS.PER_PAGE}`,
        {
            token,
            signal,
            statusMessages: {
                403: GITHUB_API_ERRORS.SUGGESTIONS_RATE_LIMIT,
                429: GITHUB_API_ERRORS.SUGGESTIONS_RATE_LIMIT,
            },
            fallbackError: GITHUB_API_ERRORS.FETCH_SUGGESTIONS,
        },
    );

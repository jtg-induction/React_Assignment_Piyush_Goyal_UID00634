export const GITHUB_API_BASE_URL =
    import.meta.env.VITE_GITHUB_API_BASE_URL || 'https://api.github.com';

export const GITHUB_API_ENDPOINTS = {
    AUTH_USER: `${GITHUB_API_BASE_URL}/user`,
    USERS: `${GITHUB_API_BASE_URL}/users`,
    SEARCH_USERS: `${GITHUB_API_BASE_URL}/search/users`,
    FOLLOWING: `${GITHUB_API_BASE_URL}/user/following`,
} as const;

export const GITHUB_API_DEFAULTS = {
    PER_PAGE: 30,
} as const;

export const GITHUB_API_ERRORS = {
    NETWORK: 'Unable to connect to GitHub. Check your internet connection.',
    AUTH_FAILED: 'GitHub authentication failed. Please try again.',
    FETCH_USER: 'Failed to fetch GitHub user. Please try again.',
    USER_NOT_FOUND: (username: string) => `User "${username}" was not found.`,
    SEARCH_USERS: 'Failed to search GitHub users. Please try again.',
    SEARCH_RATE_LIMIT: 'GitHub search rate limit exceeded. Try again shortly.',
    FETCH_CONNECTIONS: (type: string) =>
        `Failed to fetch ${type}. Please try again.`,
    FOLLOW_PERMISSION:
        'Missing permission to follow users. Ensure your PAT has the "user:follow" scope.',
    FOLLOW_USER: 'Failed to follow user. Please try again.',
    SUGGESTIONS_RATE_LIMIT:
        'GitHub API rate limit exceeded. Try again shortly.',
    FETCH_SUGGESTIONS: 'Failed to load user suggestions. Please try again.',
} as const;

export const AUTH_STORAGE_KEY = 'github_explorer_auth';

export const AUTH_ERRORS = {
    INVALID_CREDENTIALS: 'Invalid username or Personal Access Token.',
    LOGIN_FAILED: 'Login failed',
    FOLLOW_REQUIRES_AUTH: 'You must be logged in to follow users.',
} as const;

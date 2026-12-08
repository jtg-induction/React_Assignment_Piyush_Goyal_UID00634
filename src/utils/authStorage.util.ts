import type { GitHubUser } from '@app-types';

const AUTH_KEY = 'github_explorer_auth';

/** Authenticated user profile and Personal Access Token stored in session storage. */
export interface AuthSession {
    user: GitHubUser;
    token: string;
}

/**
 * Saves the authenticated session to browser session storage.
 *
 * @param session - Authenticated user profile and token to persist.
 */
export const saveAuth = (session: AuthSession): void => {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(session));
};

/**
 * Loads the persisted authentication session from browser session storage.
 *
 * @returns The stored session, or `null` if none exists.
 */
export const loadAuth = (): AuthSession | null => {
    const raw = sessionStorage.getItem(AUTH_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
};

/**
 * Removes the persisted authentication session from browser session storage.
 */
export const clearAuth = (): void => {
    sessionStorage.removeItem(AUTH_KEY);
};

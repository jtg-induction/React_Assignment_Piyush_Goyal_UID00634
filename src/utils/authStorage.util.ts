import type { GitHubUser } from '@app-types';

const AUTH_KEY = 'github_explorer_auth';

/** Authenticated user profile and Personal Access Token stored in local storage. */
export type AuthSession = {
    user: GitHubUser;
    token: string;
};

/**
 * Saves the authenticated session to browser local storage.
 *
 * @param session - Authenticated user profile and token to persist.
 */
export const saveAuth = (session: AuthSession): void => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
};

/**
 * Loads the persisted authentication session from browser local storage.
 *
 * @returns The stored session, or `null` if none exists or the stored data is invalid.
 */
export const loadAuth = (): AuthSession | null => {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) {
        return null;
    }

    try {
        return JSON.parse(raw) as AuthSession;
    } catch {
        clearAuth();
        return null;
    }
};

/**
 * Removes the persisted authentication session from browser local storage.
 */
export const clearAuth = (): void => {
    localStorage.removeItem(AUTH_KEY);
};

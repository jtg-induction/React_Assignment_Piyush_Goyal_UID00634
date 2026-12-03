import type { GitHubUser } from '@app-types';

const AUTH_KEY = 'github_explorer_auth';

export interface AuthSession {
    user: GitHubUser;
    token: string;
}

export const saveAuth = (session: AuthSession): void => {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(session));
};

export const loadAuth = (): AuthSession | null => {
    const raw = sessionStorage.getItem(AUTH_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
};

export const clearAuth = (): void => {
    sessionStorage.removeItem(AUTH_KEY);
};

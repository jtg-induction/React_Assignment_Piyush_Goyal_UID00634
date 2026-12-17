import type { GitHubUser } from '@app-types';
import {
    AUTH_ERRORS,
    GITHUB_API_ENDPOINTS,
    GITHUB_API_ERRORS,
} from '@constants';

/**
 * Authenticates a GitHub user via Personal Access Token and verifies that the
 * returned account matches the provided username.
 *
 * @param username - Expected GitHub login handle.
 * @param token - GitHub Personal Access Token.
 * @returns The authenticated GitHub user profile.
 */
export const loginWithPat = async (
    username: string,
    token: string,
): Promise<GitHubUser> => {
    let response: Response;

    try {
        response = await fetch(GITHUB_API_ENDPOINTS.AUTH_USER, {
            headers: {
                Authorization: `Bearer ${token.trim()}`,
            },
        });
    } catch {
        throw new Error(GITHUB_API_ERRORS.NETWORK);
    }

    if (response.status === 401) {
        throw new Error(AUTH_ERRORS.INVALID_CREDENTIALS);
    }

    if (!response.ok) {
        throw new Error(GITHUB_API_ERRORS.AUTH_FAILED);
    }

    const user = (await response.json()) as GitHubUser;

    if (user.login.toLowerCase() !== username.trim().toLowerCase()) {
        throw new Error(AUTH_ERRORS.INVALID_CREDENTIALS);
    }

    return user;
};

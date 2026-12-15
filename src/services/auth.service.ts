import type { GitHubUser } from '@app-types';
import { GITHUB_API_BASE_URL } from '@constants';

const GITHUB_USER_URL = `${GITHUB_API_BASE_URL}/user`;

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
        response = await fetch(GITHUB_USER_URL, {
            headers: {
                Authorization: `Bearer ${token.trim()}`,
            },
        });
    } catch {
        throw new Error(
            'Unable to connect to GitHub. Check your internet connection.',
        );
    }

    if (response.status === 401) {
        throw new Error('Invalid or expired Personal Access Token');
    }

    if (!response.ok) {
        throw new Error('GitHub authentication failed. Please try again.');
    }

    const user = (await response.json()) as GitHubUser;

    if (user.login.toLowerCase() !== username.trim().toLowerCase()) {
        throw new Error(
            'Username does not match the provided Personal Access Token.',
        );
    }

    return user;
};

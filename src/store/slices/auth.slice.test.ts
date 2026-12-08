import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { GitHubUser } from '@app-types';
import * as services from '@services';
import { setupStore } from '@store';
import * as utils from '@utils';

import { authReducer, loginUser, logout } from './auth.slice';

const mockUser: GitHubUser = {
    id: 1,
    login: 'octocat',
    avatar_url: 'https://avatars.githubusercontent.com/u/1',
    html_url: 'https://github.com/octocat',
    name: 'The Octocat',
    bio: null,
    location: null,
    blog: null,
    email: null,
    followers: 10,
    following: 5,
    public_repos: 8,
};

describe('authSlice', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        utils.clearAuth();
    });

    it('returns the initial state', () => {
        expect(authReducer(undefined, { type: '@@INIT' })).toEqual({
            user: null,
            token: null,
            loading: false,
        });
    });

    it('handles loginUser.pending and loginUser.fulfilled', async () => {
        vi.spyOn(services, 'loginWithPat').mockResolvedValue(mockUser);
        const saveAuthSpy = vi.spyOn(utils, 'saveAuth');

        const store = setupStore();
        const promise = store.dispatch(
            loginUser({ username: 'octocat', token: '  ghp_valid_token  ' }),
        );

        expect(store.getState().auth.loading).toBe(true);

        await promise;

        expect(store.getState().auth).toEqual({
            user: mockUser,
            token: 'ghp_valid_token',
            loading: false,
        });
        expect(saveAuthSpy).toHaveBeenCalledWith({
            user: mockUser,
            token: 'ghp_valid_token',
        });
    });

    it('handles loginUser.rejected and opens error snackbar', async () => {
        vi.spyOn(services, 'loginWithPat').mockRejectedValue(
            new Error('Invalid Personal Access Token'),
        );

        const store = setupStore();
        await store.dispatch(
            loginUser({ username: 'octocat', token: 'bad_token' }),
        );

        expect(store.getState().auth).toEqual({
            user: null,
            token: null,
            loading: false,
        });
        expect(store.getState().ui.snackbar).toEqual({
            open: true,
            message: 'Invalid Personal Access Token',
            severity: 'error',
        });
    });

    it('resets state and clears storage on logout', () => {
        const clearAuthSpy = vi.spyOn(utils, 'clearAuth');
        const store = setupStore({
            auth: {
                user: mockUser,
                token: 'ghp_valid_token',
                loading: false,
            },
        });

        store.dispatch(logout());

        expect(store.getState().auth).toEqual({
            user: null,
            token: null,
            loading: false,
        });
        expect(clearAuthSpy).toHaveBeenCalledTimes(1);
    });
});

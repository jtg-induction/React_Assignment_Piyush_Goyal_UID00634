import type { GitHubUser } from '@app-types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginWithPat } from '@services';
import { type AuthSession, clearAuth, loadAuth, saveAuth } from '@utils';

import { followGitHubUser } from './user.slice';

interface AuthState {
    user: GitHubUser | null;
    token: string | null;
    loading: boolean;
    error: string | null;
}

const savedAuth = loadAuth();

const initialState: AuthState = {
    user: savedAuth?.user ?? null,
    token: savedAuth?.token ?? null,
    loading: false,
    error: null,
};

/**
 * Authenticates the user with a GitHub username and Personal Access Token,
 * persisting the session on success.
 */
export const loginUser = createAsyncThunk<
    AuthSession,
    { username: string; token: string },
    { rejectValue: string }
>('auth/loginUser', async ({ username, token }, { rejectWithValue }) => {
    try {
        const user = await loginWithPat(username, token);
        const session = { user, token: token.trim() };
        saveAuth(session);
        return session;
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Login failed';
        return rejectWithValue(message);
    }
});

/**
 * Redux slice managing authentication state, user session, and login errors.
 */
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        /** Resets the current authentication error message. */
        clearAuthError: (state) => {
            state.error = null;
        },
        /** Clears the user session from Redux state and browser storage. */
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.error = null;
            clearAuth();
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? 'Login failed';
            })
            .addCase(followGitHubUser.fulfilled, (state) => {
                if (state.user && state.token) {
                    state.user.following += 1;
                    saveAuth({ user: state.user, token: state.token });
                }
            });
    },
});

export const { clearAuthError, logout } = authSlice.actions;
export default authSlice.reducer;

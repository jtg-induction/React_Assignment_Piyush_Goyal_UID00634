import type { GitHubUser } from '@app-types';
import {
    createAsyncThunk,
    createListenerMiddleware,
    createSlice,
} from '@reduxjs/toolkit';
import { loginWithPat } from '@services';
import { type AuthSession, clearAuth, loadAuth, saveAuth } from '@utils';

type AuthState = {
    user: GitHubUser | null;
    token: string | null;
    loading: boolean;
    error: string | null;
};

const getInitialState = (): AuthState => {
    const savedAuth = loadAuth();
    return {
        user: savedAuth?.user ?? null,
        token: savedAuth?.token ?? null,
        loading: false,
        error: null,
    };
};

/**
 * Authenticates the user with a GitHub username and Personal Access Token.
 */
export const loginUser = createAsyncThunk<
    AuthSession,
    { username: string; token: string },
    { rejectValue: string }
>('auth/loginUser', async ({ username, token }, { rejectWithValue }) => {
    try {
        const user = await loginWithPat(username, token);
        return { user, token: token.trim() };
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
    initialState: getInitialState,
    reducers: {
        /** Resets the current authentication error message. */
        clearAuthError: (state) => {
            state.error = null;
        },
        /** Clears the user session from Redux state. */
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.error = null;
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
            });
    },
});

export const { clearAuthError, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const authListenerMiddleware = createListenerMiddleware();

authListenerMiddleware.startListening({
    actionCreator: loginUser.fulfilled,
    effect: (action) => {
        saveAuth(action.payload);
    },
});

authListenerMiddleware.startListening({
    actionCreator: logout,
    effect: () => {
        clearAuth();
    },
});

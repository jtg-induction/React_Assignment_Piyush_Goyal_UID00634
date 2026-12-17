import type { GitHubUser } from '@app-types';
import { AUTH_ERRORS } from '@constants';
import {
    createAsyncThunk,
    createListenerMiddleware,
    createSlice,
} from '@reduxjs/toolkit';
import { loginWithPat } from '@services';
import { type AuthSession, clearAuth, loadAuth, saveAuth } from '@utils';

import { followGitHubUser } from './user.slice';

type AuthState = {
    user: GitHubUser | null;
    token: string | null;
    loading: boolean;
};

const getInitialState = (): AuthState => {
    const savedAuth = loadAuth();
    return {
        user: savedAuth?.user ?? null,
        token: savedAuth?.token ?? null,
        loading: false,
    };
};

export const loginUser = createAsyncThunk<
    AuthSession,
    { username: string; token: string },
    { rejectValue: string }
>('auth/loginUser', async ({ username, token }, { rejectWithValue }) => {
    try {
        const user = await loginWithPat(username, token);
        return { user, token: token.trim() };
    } catch (err) {
        const message =
            err instanceof Error ? err.message : AUTH_ERRORS.LOGIN_FAILED;
        return rejectWithValue(message);
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState: getInitialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })
            .addCase(loginUser.rejected, (state) => {
                state.loading = false;
            })
            .addCase(followGitHubUser.fulfilled, (state) => {
                if (state.user) {
                    state.user.following += 1;
                }
            });
    },
});

export const { logout } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const authListenerMiddleware = createListenerMiddleware();

authListenerMiddleware.startListening({
    actionCreator: loginUser.fulfilled,
    effect: (_action, listenerApi) => {
        const { user, token } = (listenerApi.getState() as { auth: AuthState })
            .auth;
        if (user && token) {
            saveAuth({ user, token });
        }
    },
});

authListenerMiddleware.startListening({
    actionCreator: followGitHubUser.fulfilled,
    effect: (_action, listenerApi) => {
        const { user, token } = (listenerApi.getState() as { auth: AuthState })
            .auth;
        if (user && token) {
            saveAuth({ user, token });
        }
    },
});

authListenerMiddleware.startListening({
    actionCreator: logout,
    effect: () => {
        clearAuth();
    },
});

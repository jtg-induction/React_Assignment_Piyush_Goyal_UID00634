import type { GitHubUser } from '@app-types';
import { AUTH_ERRORS, GITHUB_API_ERRORS } from '@constants';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchGitHubUser, followUser } from '@services';
import type { RootState } from '@store';

import { showSnackbar } from './ui.slice';

type UserState = {
    searchedUser: GitHubUser | null;
    loading: boolean;
    followLoading: boolean;
};

const initialState: UserState = {
    searchedUser: null,
    loading: false,
    followLoading: false,
};

export const searchGitHubUser = createAsyncThunk<
    GitHubUser,
    string,
    { state: RootState; rejectValue: string }
>(
    'user/searchGitHubUser',
    async (username, { dispatch, getState, rejectWithValue }) => {
        try {
            const token = getState().auth.token;
            return await fetchGitHubUser(username, token);
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : GITHUB_API_ERRORS.FETCH_USER;
            dispatch(showSnackbar({ message, severity: 'error' }));
            return rejectWithValue(message);
        }
    },
);

export const followGitHubUser = createAsyncThunk<
    void,
    string,
    { state: RootState; rejectValue: string }
>(
    'user/followGitHubUser',
    async (username, { dispatch, getState, rejectWithValue }) => {
        const token = getState().auth.token;
        if (!token) {
            const message = AUTH_ERRORS.FOLLOW_REQUIRES_AUTH;
            dispatch(showSnackbar({ message, severity: 'error' }));
            return rejectWithValue(message);
        }

        try {
            await followUser(username, token);
            dispatch(
                showSnackbar({
                    message: `Followed @${username}`,
                    severity: 'success',
                }),
            );
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : GITHUB_API_ERRORS.FOLLOW_USER;
            dispatch(showSnackbar({ message, severity: 'error' }));
            return rejectWithValue(message);
        }
    },
);

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        clearSearchedUser: (state) => {
            state.searchedUser = null;
            state.loading = false;
            state.followLoading = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(searchGitHubUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(searchGitHubUser.fulfilled, (state, action) => {
                state.loading = false;
                state.searchedUser = action.payload;
            })
            .addCase(searchGitHubUser.rejected, (state) => {
                state.loading = false;
                state.searchedUser = null;
            })
            .addCase(followGitHubUser.pending, (state) => {
                state.followLoading = true;
            })
            .addCase(followGitHubUser.fulfilled, (state) => {
                state.followLoading = false;
                if (state.searchedUser) {
                    state.searchedUser.followers += 1;
                }
            })
            .addCase(followGitHubUser.rejected, (state) => {
                state.followLoading = false;
            });
    },
});

export const { clearSearchedUser } = userSlice.actions;
export const userReducer = userSlice.reducer;

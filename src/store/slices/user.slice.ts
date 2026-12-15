import type { GitHubUser } from '@app-types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchGitHubUser, followUser } from '@services';
import type { RootState } from '@store';

interface UserState {
    searchedUser: GitHubUser | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    searchedUser: null,
    loading: false,
    error: null,
};

export const searchGitHubUser = createAsyncThunk<
    GitHubUser,
    string,
    { state: RootState; rejectValue: string }
>('user/searchGitHubUser', async (username, { getState, rejectWithValue }) => {
    try {
        const token = getState().auth.token;
        return await fetchGitHubUser(username, token);
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Failed to fetch GitHub user';
        return rejectWithValue(message);
    }
});

export const followGitHubUser = createAsyncThunk<
    void,
    string,
    { state: RootState; rejectValue: string }
>('user/followGitHubUser', async (username, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) {
        return rejectWithValue('You must be logged in to follow users.');
    }

    try {
        await followUser(username, token);
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'Failed to follow user';
        return rejectWithValue(message);
    }
});

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        clearSearchedUser: (state) => {
            state.searchedUser = null;
            state.loading = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(searchGitHubUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchGitHubUser.fulfilled, (state, action) => {
                state.loading = false;
                state.searchedUser = action.payload;
            })
            .addCase(searchGitHubUser.rejected, (state, action) => {
                state.loading = false;
                state.searchedUser = null;
                state.error = action.payload ?? 'Failed to fetch GitHub user';
            })
            .addCase(followGitHubUser.fulfilled, (state) => {
                if (state.searchedUser) {
                    state.searchedUser.followers += 1;
                }
            });
    },
});

export const { clearSearchedUser } = userSlice.actions;
export default userSlice.reducer;

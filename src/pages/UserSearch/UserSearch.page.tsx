import { useEffect } from 'react';

import { useSearchParams } from 'react-router-dom';

import { Alert, Box, CircularProgress, Typography } from '@mui/material';

import { ProfilePage } from '@pages';
import {
    clearSearchedUser,
    followGitHubUser,
    searchGitHubUser,
    useAppDispatch,
    useAppSelector,
} from '@store';

export const UserSearchPage = () => {
    const [searchParams] = useSearchParams();
    const username = searchParams.get('user')?.trim() ?? '';

    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.auth.user);
    const { searchedUser, loading, error } = useAppSelector(
        (state) => state.user,
    );

    useEffect(() => {
        if (username) {
            void dispatch(searchGitHubUser(username));
        } else {
            dispatch(clearSearchedUser());
        }
    }, [dispatch, username]);

    const showFollowButton = Boolean(
        currentUser &&
            searchedUser &&
            currentUser.login.toLowerCase() !==
                searchedUser.login.toLowerCase(),
    );

    const handleFollow = () => {
        if (!searchedUser) return;
        void dispatch(followGitHubUser(searchedUser.login));
    };

    if (username && !loading && !error && searchedUser) {
        return (
            <ProfilePage
                user={searchedUser}
                showFollowButton={showFollowButton}
                onFollow={handleFollow}
            />
        );
    }

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="75vh"
        >
            {!username && (
                <Typography variant="body1" color="text.secondary">
                    Search for any GitHub username to view their profile.
                </Typography>
            )}

            {username && loading && <CircularProgress />}

            {username && !loading && error && (
                <Alert severity="error">{error}</Alert>
            )}
        </Box>
    );
};

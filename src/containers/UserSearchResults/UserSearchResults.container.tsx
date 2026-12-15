import { useEffect } from 'react';

import { useSearchParams } from 'react-router-dom';

import { Box, CircularProgress, Typography } from '@mui/material';

import { Profile } from '@containers';
import {
    clearSearchedUser,
    followGitHubUser,
    searchGitHubUser,
    useAppDispatch,
    useAppSelector,
} from '@store';

export const UserSearchResults = () => {
    const [searchParams] = useSearchParams();
    const username = searchParams.get('user')?.trim() ?? '';

    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.auth.user);
    const { searchedUser, loading, followLoading } = useAppSelector(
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

    if (username && !loading && searchedUser) {
        return (
            <Profile
                user={searchedUser}
                showFollowButton={showFollowButton}
                followLoading={followLoading}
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
        </Box>
    );
};

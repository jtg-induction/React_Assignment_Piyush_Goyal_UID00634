import { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import { Alert, Box, CircularProgress, Typography } from '@mui/material';

import { UserInfoCard } from '@components';
import { UserConnectionsContainer } from '@containers';
import type { ConnectionType } from '@services';
import {
    followGitHubUser,
    searchGitHubUser,
    useAppDispatch,
    useAppSelector,
} from '@store';

/**
 * Displays the profile card, follow action, and connections modal for a user
 * specified via the `?user=` query parameter.
 */
export const UserSearchPage = () => {
    const [searchParams] = useSearchParams();
    const username = searchParams.get('user')?.trim() ?? '';

    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.auth.user);
    const { searchedUser, loading, error } = useAppSelector(
        (state) => state.user,
    );
    const [connectionType, setConnectionType] = useState<ConnectionType | null>(
        null,
    );

    useEffect(() => {
        if (username) {
            void dispatch(searchGitHubUser(username));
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

            {username && !loading && !error && searchedUser && (
                <>
                    <UserInfoCard
                        user={searchedUser}
                        showFollowButton={showFollowButton}
                        onFollow={handleFollow}
                        onStatClick={setConnectionType}
                    />

                    {connectionType && (
                        <UserConnectionsContainer
                            open
                            onClose={() => setConnectionType(null)}
                            username={searchedUser.login}
                            type={connectionType}
                            totalCount={
                                connectionType === 'followers'
                                    ? searchedUser.followers
                                    : searchedUser.following
                            }
                        />
                    )}
                </>
            )}
        </Box>
    );
};

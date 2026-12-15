import { useEffect, useState } from 'react';

import { Box } from '@mui/material';

import { UserInfoCard } from '@components';
import { UserConnections } from '@containers';
import type { ConnectionType } from '@services';
import { useAppSelector } from '@store';

import type { ProfilePageProps } from './Profile.type';

export const ProfilePage = ({
    user: userProp,
    showFollowButton = false,
    onFollow,
}: ProfilePageProps) => {
    const authUser = useAppSelector((state) => state.auth.user);
    const user = userProp ?? authUser;
    const [connectionType, setConnectionType] = useState<ConnectionType | null>(
        null,
    );

    useEffect(() => {
        setConnectionType(null);
    }, [user?.login]);

    if (!user) {
        return null;
    }

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="75vh"
        >
            <UserInfoCard
                user={user}
                showFollowButton={showFollowButton}
                onFollow={onFollow}
                onStatClick={setConnectionType}
            />

            {connectionType && (
                <UserConnections
                    open
                    onClose={() => setConnectionType(null)}
                    username={user.login}
                    type={connectionType}
                    totalCount={
                        connectionType === 'followers'
                            ? user.followers
                            : user.following
                    }
                />
            )}
        </Box>
    );
};

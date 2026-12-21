import { useState } from 'react';

import { Box } from '@mui/material';

import { UserInfoCard } from '@components';
import { UserConnections } from '@containers';
import type { ConnectionType } from '@services';
import { useAppSelector } from '@store';

import type { ProfileContainerProps } from './Profile.type';

export const Profile = (props: ProfileContainerProps) => {
    const {
        user: userProp,
        showFollowButton = false,
        followLoading = false,
        onFollow,
    } = props;

    const authUser = useAppSelector((state) => state.auth.user);
    const user = userProp ?? authUser;
    const [connectionType, setConnectionType] = useState<ConnectionType | null>(
        null,
    );

    if (!user) return null;

    return (
        <Box key={user.login}>
            <UserInfoCard
                user={user}
                showFollowButton={showFollowButton}
                followLoading={followLoading}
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

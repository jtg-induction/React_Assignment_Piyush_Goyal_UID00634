import { useState } from 'react';

import { Box } from '@mui/material';

import { UserInfoCard } from '@components';
import { UserConnectionsContainer } from '@containers';
import type { ConnectionType } from '@services';
import { useAppSelector } from '@store';

export const ProfilePage = () => {
    const user = useAppSelector((state) => state.auth.user);
    const [connectionType, setConnectionType] = useState<ConnectionType | null>(
        null,
    );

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
            <UserInfoCard user={user} onStatClick={setConnectionType} />

            {connectionType && (
                <UserConnectionsContainer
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

import { useState } from 'react';

import { Box } from '@mui/material';

import { UserConnectionsDialog, UserInfoCard } from '@components';
import type { ConnectionType } from '@services';
import { useAppSelector } from '@store';

/**
 * Displays the authenticated user's profile card and followers/following dialog.
 */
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
                <UserConnectionsDialog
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

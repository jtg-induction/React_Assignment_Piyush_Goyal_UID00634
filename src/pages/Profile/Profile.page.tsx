import { Box } from '@mui/material';

import { Profile } from '@containers';

export const ProfilePage = () => (
    <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="75vh"
    >
        <Profile />
    </Box>
);

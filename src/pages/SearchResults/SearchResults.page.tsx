import { Box } from '@mui/material';

import { UserSearchResults } from '@containers';

export const SearchResults = () => (
    <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="75vh"
    >
        <UserSearchResults />
    </Box>
);

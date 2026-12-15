import { Outlet } from 'react-router-dom';

import { Container, Stack } from '@mui/material';

import { Header } from './Header';

/**
 * Main page layout with a sticky header and centered content area.
 */
export const AppLayout = () => (
    <Stack sx={{ minHeight: '100vh' }}>
        <Header />
        <Container component="main" maxWidth="lg" sx={{ flex: 1, py: 8 }}>
            <Outlet />
        </Container>
    </Stack>
);

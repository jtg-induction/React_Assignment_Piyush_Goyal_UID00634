import { Outlet } from 'react-router-dom';

import { Box, Container } from '@mui/material';

import { Header } from './Header';

export const AppLayout = () => (
    <Box
        sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        <Header />
        <Container component="main" maxWidth="lg" sx={{ flex: 1, py: 8 }}>
            <Outlet />
        </Container>
    </Box>
);

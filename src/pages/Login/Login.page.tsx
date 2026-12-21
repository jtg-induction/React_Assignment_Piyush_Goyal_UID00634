import { GitHub } from '@mui/icons-material';
import { Container, Stack, Typography } from '@mui/material';

import { LoginForm } from '@containers';

export const Login = () => (
    <Container maxWidth="xs">
        <Stack spacing={4} justifyContent="center" minHeight="75vh">
            <Stack spacing={2} alignItems="center" textAlign="center">
                <GitHub fontSize="large" />
                <Typography variant="h3" component="h1">
                    Sign in to GitHub Explorer
                </Typography>
            </Stack>

            <LoginForm />
        </Stack>
    </Container>
);

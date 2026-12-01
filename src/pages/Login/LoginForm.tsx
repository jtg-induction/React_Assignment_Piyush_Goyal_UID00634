import type { FormEvent } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import { GitHub, Visibility, VisibilityOff } from '@mui/icons-material';
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    InputAdornment,
    Link,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

import { ROUTES } from '@constants';

interface LoginFormProps {
    username: string;
    token: string;
    showToken: boolean;
    usernameError?: string;
    tokenError?: string;
    onUsernameChange: (value: string) => void;
    onTokenChange: (value: string) => void;
    onToggleShowToken: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    authError: string | null;
}

export const LoginForm = ({
    username,
    token,
    showToken,
    usernameError,
    tokenError,
    onUsernameChange,
    onTokenChange,
    onToggleShowToken,
    onSubmit,
    loading,
    authError,
}: LoginFormProps) => (
    <Box
        sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '75vh',
        }}
    >
        <Card sx={{ width: '100%', maxWidth: '44rem' }}>
            <CardContent sx={{ p: 8, '&:last-child': { pb: 8 } }}>
                <Stack spacing={5}>
                    <Stack spacing={2} alignItems="center" textAlign="center">
                        <Box
                            sx={(theme) => ({
                                width: '5rem',
                                height: '5rem',
                                borderRadius: '1.2rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: theme.palette.secondary.light,
                                color: theme.palette.primary.main,
                            })}
                        >
                            <GitHub sx={{ fontSize: '2.8rem' }} />
                        </Box>
                        <Typography
                            variant="h4"
                            component="h1"
                            fontWeight={700}
                        >
                            Sign in to GitHub Explorer
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Enter your GitHub username and Personal Access Token
                        </Typography>
                    </Stack>

                    <Box component="form" onSubmit={onSubmit} noValidate>
                        <Stack spacing={4}>
                            <TextField
                                id="username"
                                label="GitHub Username"
                                placeholder="octocat"
                                fullWidth
                                value={username}
                                onChange={(e) =>
                                    onUsernameChange(e.target.value)
                                }
                                error={Boolean(usernameError)}
                                helperText={usernameError}
                            />

                            <TextField
                                id="token"
                                label="Personal Access Token"
                                type={showToken ? 'text' : 'password'}
                                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                                fullWidth
                                value={token}
                                onChange={(e) => onTokenChange(e.target.value)}
                                error={Boolean(tokenError)}
                                helperText={tokenError}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    type="button"
                                                    aria-label={
                                                        showToken
                                                            ? 'Hide token'
                                                            : 'Show token'
                                                    }
                                                    onClick={onToggleShowToken}
                                                    edge="end"
                                                >
                                                    {showToken ? (
                                                        <VisibilityOff />
                                                    ) : (
                                                        <Visibility />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            {authError && (
                                <Alert severity="error" sx={{ mb: 2 }}>
                                    {authError}
                                </Alert>
                            )}

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </Button>
                        </Stack>
                    </Box>

                    <Box textAlign="center">
                        <Link
                            component={RouterLink}
                            to={ROUTES.ROOT}
                            underline="hover"
                            variant="body2"
                            fontWeight={600}
                        >
                            Search GitHub users instead
                        </Link>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    </Box>
);

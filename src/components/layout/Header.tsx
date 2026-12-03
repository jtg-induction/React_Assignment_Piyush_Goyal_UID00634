import { NavLink, useNavigate } from 'react-router-dom';

import { GitHub, Search } from '@mui/icons-material';
import type { Theme } from '@mui/material';
import {
    AppBar,
    Box,
    Button,
    Container,
    InputAdornment,
    Stack,
    TextField,
    Toolbar,
    Typography,
} from '@mui/material';

import { ROUTES } from '@constants';
import { logout, useAppDispatch, useAppSelector } from '@stores';

const AUTH_LINKS = [
    { label: 'Who to Follow', path: ROUTES.SUGGESTIONS },
    { label: 'My Profile', path: ROUTES.PROFILE },
];

const navButtonSx = (theme: Theme) => ({
    color: theme.palette.grey[400],
    '&:hover': {
        color: theme.palette.common.white,
    },
    '&.active': {
        color: theme.palette.common.white,
        backgroundColor: theme.palette.grey[800],
    },
});

export const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);

    const handleLogout = () => {
        dispatch(logout());
        void navigate(ROUTES.LOGIN, { replace: true });
    };

    return (
        <AppBar
            position="sticky"
            sx={(theme) => ({
                backgroundColor: theme.palette.grey[900],
                color: theme.palette.common.white,
            })}
        >
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        justifyContent: 'space-between',
                        gap: 4,
                        minHeight: '6.4rem',
                    }}
                >
                    <Stack direction="row" spacing={4} alignItems="center">
                        <Box
                            component={NavLink}
                            to={ROUTES.ROOT}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                textDecoration: 'none',
                                color: 'inherit',
                            }}
                        >
                            <GitHub sx={{ fontSize: '2.6rem' }} />
                            <Typography
                                variant="h6"
                                component="span"
                                fontWeight={700}
                            >
                                GitHub Explorer
                            </Typography>
                        </Box>

                        <TextField
                            size="small"
                            placeholder="Search GitHub users..."
                            slotProps={{
                                htmlInput: {
                                    'aria-label': 'Search GitHub users',
                                },
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Search
                                                sx={(theme) => ({
                                                    color: theme.palette
                                                        .grey[400],
                                                })}
                                            />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            sx={(theme) => ({
                                width: '26rem',
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: theme.palette.grey[800],
                                    color: theme.palette.common.white,
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: theme.palette.grey[700],
                                },
                            })}
                        />
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                        {user ? (
                            <>
                                {AUTH_LINKS.map((link) => (
                                    <Button
                                        key={link.path}
                                        component={NavLink}
                                        to={link.path}
                                        sx={navButtonSx}
                                    >
                                        {link.label}
                                    </Button>
                                ))}
                                <Button onClick={handleLogout} sx={navButtonSx}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <Button
                                component={NavLink}
                                to={ROUTES.LOGIN}
                                sx={navButtonSx}
                            >
                                Login
                            </Button>
                        )}
                    </Stack>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

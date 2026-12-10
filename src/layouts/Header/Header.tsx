import { NavLink, useNavigate } from 'react-router-dom';

import { GitHub, Search } from '@mui/icons-material';
import { Container, InputAdornment, Stack, Typography } from '@mui/material';

import { ROUTES } from '@constants';
import { logout, useAppDispatch, useAppSelector } from '@store';

import {
    LogoLink,
    NavButton,
    SearchField,
    StyledAppBar,
    StyledToolbar,
} from './Header.style';

const AUTH_LINKS = [
    { label: 'Who to Follow', path: ROUTES.SUGGESTIONS },
    { label: 'My Profile', path: ROUTES.PROFILE },
];

/**
 * Top application navigation bar displaying the brand logo, user search input,
 * and authentication-aware navigation actions.
 */
export const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);

    const handleLogout = () => {
        dispatch(logout());
        void navigate(ROUTES.LOGIN, { replace: true });
    };

    return (
        <StyledAppBar position="sticky">
            <Container maxWidth="lg">
                <StyledToolbar disableGutters>
                    <Stack direction="row" spacing={4} alignItems="center">
                        <LogoLink to={ROUTES.ROOT}>
                            <GitHub
                                sx={(theme) => ({
                                    fontSize: theme.typography.pxToRem(26),
                                })}
                            />
                            <Typography
                                variant="h6"
                                component="span"
                                fontWeight={700}
                            >
                                GitHub Explorer
                            </Typography>
                        </LogoLink>

                        <SearchField
                            size="small"
                            placeholder="Search GitHub users..."
                            slotProps={{
                                htmlInput: {
                                    'aria-label': 'Search GitHub users',
                                },
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Search fontSize="small" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                        {user ? (
                            <>
                                {AUTH_LINKS.map((link) => (
                                    <NavButton
                                        key={link.path}
                                        component={NavLink}
                                        to={link.path}
                                    >
                                        {link.label}
                                    </NavButton>
                                ))}
                                <NavButton onClick={handleLogout}>
                                    Logout
                                </NavButton>
                            </>
                        ) : (
                            <NavButton component={NavLink} to={ROUTES.LOGIN}>
                                Login
                            </NavButton>
                        )}
                    </Stack>
                </StyledToolbar>
            </Container>
        </StyledAppBar>
    );
};

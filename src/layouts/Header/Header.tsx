import { useState } from 'react';

import { NavLink, useNavigate } from 'react-router-dom';

import { GitHub } from '@mui/icons-material';
import {
    Button,
    Container,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material';

import { ROUTES } from '@constants';
import { UserSearch } from '@containers';
import { logout, useAppDispatch, useAppSelector } from '@store';

import {
    HeaderAvatar,
    LogoLink,
    NavButton,
    StyledAppBar,
    StyledToolbar,
} from './Header.style';

export const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);
    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

    const closeMenu = () => setMenuAnchor(null);

    const handleLogout = () => {
        closeMenu();
        dispatch(logout());
        void navigate(ROUTES.LOGIN, { replace: true });
    };

    return (
        <StyledAppBar position="sticky">
            <Container maxWidth="lg">
                <StyledToolbar disableGutters>
                    <Stack direction="row" spacing={4} alignItems="center">
                        <LogoLink to={ROUTES.ROOT}>
                            <GitHub />
                            <Typography variant="h3" component="span">
                                GitHub Explorer
                            </Typography>
                        </LogoLink>
                        <UserSearch />
                    </Stack>

                    <Stack direction="row" spacing={1.5} alignItems="center">
                        {user ? (
                            <>
                                <NavButton
                                    component={NavLink}
                                    to={ROUTES.SUGGESTIONS}
                                >
                                    Who to Follow
                                </NavButton>

                                <IconButton
                                    aria-label="Account menu"
                                    onClick={(e) =>
                                        setMenuAnchor(e.currentTarget)
                                    }
                                >
                                    <HeaderAvatar
                                        src={user.avatar_url}
                                        alt={user.login}
                                    />
                                </IconButton>

                                <Menu
                                    anchorEl={menuAnchor}
                                    open={Boolean(menuAnchor)}
                                    onClose={closeMenu}
                                >
                                    <MenuItem
                                        component={NavLink}
                                        to={ROUTES.PROFILE}
                                        onClick={closeMenu}
                                    >
                                        My Profile
                                    </MenuItem>
                                    <MenuItem onClick={handleLogout}>
                                        Logout
                                    </MenuItem>
                                </Menu>
                            </>
                        ) : (
                            <Button
                                variant="contained"
                                component={NavLink}
                                to={ROUTES.LOGIN}
                            >
                                Login
                            </Button>
                        )}
                    </Stack>
                </StyledToolbar>
            </Container>
        </StyledAppBar>
    );
};

import { useState } from 'react';

import { NavLink, useNavigate } from 'react-router-dom';

import {
    Container,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material';

import { ROUTES } from '@constants';
import { logout, useAppDispatch, useAppSelector } from '@store';

import {
    HeaderAvatar,
    LogoIcon,
    LogoLink,
    NavButton,
    StyledAppBar,
    StyledToolbar,
} from './Header.styles';
import { UserSearchBox } from './UserSearchBox';

/**
 * Top application navigation bar displaying the brand logo, user search box,
 * and authentication-aware navigation actions.
 */
export const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);
    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

    const handleLogout = () => {
        setMenuAnchor(null);
        dispatch(logout());
        void navigate(ROUTES.LOGIN, { replace: true });
    };

    return (
        <StyledAppBar position="sticky">
            <Container maxWidth="lg">
                <StyledToolbar disableGutters>
                    <Stack direction="row" spacing={4} alignItems="center">
                        <LogoLink to={ROUTES.ROOT}>
                            <LogoIcon />
                            <Typography
                                variant="h6"
                                component="span"
                                fontWeight={700}
                            >
                                GitHub Explorer
                            </Typography>
                        </LogoLink>

                        <UserSearchBox />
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
                                    size="small"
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
                                    onClose={() => setMenuAnchor(null)}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'right',
                                    }}
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                >
                                    <MenuItem
                                        component={NavLink}
                                        to={ROUTES.PROFILE}
                                        onClick={() => setMenuAnchor(null)}
                                    >
                                        My Profile
                                    </MenuItem>
                                    <MenuItem onClick={handleLogout}>
                                        Logout
                                    </MenuItem>
                                </Menu>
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

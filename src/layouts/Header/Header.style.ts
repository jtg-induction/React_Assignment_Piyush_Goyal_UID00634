import { NavLink } from 'react-router-dom';

import type { ButtonProps } from '@mui/material';
import { AppBar, Avatar, Button, styled, Toolbar } from '@mui/material';

import type { NavButtonLinkProps } from './Header.type';

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    borderBottom: `1px solid ${theme.palette.divider}`,
    boxShadow: 'none',
}));

export const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    justifyContent: 'space-between',
    gap: theme.spacing(4),
    minHeight: theme.typography.pxToRem(64),
}));

export const LogoLink = styled(NavLink)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    textDecoration: 'none',
    color: 'inherit',
}));

export const NavButton = styled(Button)<ButtonProps & NavButtonLinkProps>(
    ({ theme }) => ({
        color: theme.palette.text.secondary,
        '&:hover': {
            color: theme.palette.text.primary,
            backgroundColor: theme.palette.action.hover,
        },
        '&.active': {
            color: theme.palette.text.primary,
            fontWeight: 600,
        },
    }),
);

export const HeaderAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.typography.pxToRem(36),
    height: theme.typography.pxToRem(36),
    fontSize: theme.typography.pxToRem(15),
    backgroundColor: theme.palette.primary.main,
}));

import { NavLink } from 'react-router-dom';

import type { ButtonProps } from '@mui/material';
import {
    AppBar,
    Button,
    inputAdornmentClasses,
    outlinedInputClasses,
    styled,
    svgIconClasses,
    TextField,
    Toolbar,
} from '@mui/material';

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

export const SearchField = styled(TextField)(({ theme }) => ({
    width: theme.typography.pxToRem(260),
    [`& .${outlinedInputClasses.root}`]: {
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
    },
    [`& .${outlinedInputClasses.notchedOutline}`]: {
        borderColor: theme.palette.divider,
    },
    [`& .${inputAdornmentClasses.root} .${svgIconClasses.root}`]: {
        color: theme.palette.text.secondary,
    },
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

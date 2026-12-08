import type { ElementType } from 'react';
import type { NavLinkProps } from 'react-router-dom';
import { NavLink } from 'react-router-dom';

import { GitHub } from '@mui/icons-material';
import type { ButtonProps } from '@mui/material';
import {
    AppBar,
    Button,
    outlinedInputClasses,
    styled,
    TextField,
    Toolbar,
} from '@mui/material';

type NavButtonLinkProps = {
    component?: ElementType;
} & Partial<Pick<NavLinkProps, 'to'>>;

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
    backgroundColor: theme.palette.grey[900],
    color: theme.palette.common.white,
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

export const LogoIcon = styled(GitHub)(({ theme }) => ({
    fontSize: theme.typography.pxToRem(26),
}));

export const SearchField = styled(TextField)(({ theme }) => ({
    width: theme.typography.pxToRem(260),
    [`& .${outlinedInputClasses.root}`]: {
        backgroundColor: theme.palette.grey[800],
        color: theme.palette.common.white,
    },
    [`& .${outlinedInputClasses.notchedOutline}`]: {
        borderColor: theme.palette.grey[700],
    },
    '& .MuiInputAdornment-root .MuiSvgIcon-root': {
        color: theme.palette.grey[400],
    },
}));

export const NavButton = styled(Button)<ButtonProps & NavButtonLinkProps>(
    ({ theme }) => ({
        color: theme.palette.grey[400],
        '&:hover': {
            color: theme.palette.common.white,
        },
        '&.active': {
            color: theme.palette.common.white,
            backgroundColor: theme.palette.grey[800],
        },
    }),
);

import { Link } from 'react-router-dom';

import { Avatar, Box, styled } from '@mui/material';

export const LoaderBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    padding: theme.spacing(4, 0),
}));

export const SuggestionAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.typography.pxToRem(48),
    height: theme.typography.pxToRem(48),
}));

export const ProfileLink = styled(Link)(({ theme }) => ({
    textDecoration: 'none',
    color: 'inherit',
    fontWeight: 600,
    fontSize: theme.typography.pxToRem(16),
    '&:hover': {
        color: theme.palette.primary.main,
    },
}));

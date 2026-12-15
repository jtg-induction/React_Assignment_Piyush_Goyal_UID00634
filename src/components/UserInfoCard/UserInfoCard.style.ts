import { Avatar, Box, Button, ButtonBase, Card, styled } from '@mui/material';

export const ProfileCard = styled(Card)(({ theme }) => ({
    width: '100%',
    maxWidth: theme.typography.pxToRem(1408),
    overflow: 'hidden',
}));

export const BannerHeader = styled(Box)(({ theme }) => ({
    padding: theme.spacing(5, 4),
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: theme.spacing(3),
    '& .MuiTypography-h3': {
        opacity: 0.95,
    },
    [theme.breakpoints.up('sm')]: {
        padding: theme.spacing(5, 6),
    },
}));

export const ProfileAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.typography.pxToRem(104),
    height: theme.typography.pxToRem(104),
    borderRadius: theme.typography.pxToRem(16),
    backgroundColor: theme.palette.common.white,
}));

export const FollowButton = styled(Button)(({ theme }) => ({
    backgroundColor: theme.palette.common.white,
    color: theme.palette.primary.main,
    '&:hover': {
        backgroundColor: theme.palette.secondary.light,
    },
    '&.Mui-disabled': {
        backgroundColor: theme.palette.common.white,
        color: theme.palette.primary.main,
        opacity: 0.7,
    },
}));

export const StatTile = styled(ButtonBase)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    textAlign: 'left',
    padding: theme.spacing(2.5, 3),
    borderRadius: theme.typography.pxToRem(12),
    backgroundColor: theme.palette.secondary.light,
    border: `1px solid ${theme.palette.divider}`,
    minWidth: theme.typography.pxToRem(150),
    transition: 'border-color 0.2s',
    '&:hover:not(:disabled)': {
        borderColor: theme.palette.primary.main,
    },
}));

export const StatIconBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(1.5),
    borderRadius: theme.typography.pxToRem(10),
    display: 'flex',
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.primary.main,
}));

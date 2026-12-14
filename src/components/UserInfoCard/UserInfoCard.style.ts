import {
    Avatar,
    Box,
    Button,
    Card,
    Link,
    Stack,
    styled,
    Typography,
} from '@mui/material';

/** Outer profile card container. */
export const ProfileCard = styled(Card)(({ theme }) => ({
    width: '100%',
    maxWidth: theme.typography.pxToRem(1408),
    overflow: 'hidden',
}));

/** Gradient banner header displaying avatar, identity, and optional follow action. */
export const BannerHeader = styled(Box)(({ theme }) => ({
    padding: theme.spacing(5, 4),
    background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.main} 55%, ${theme.palette.secondary.dark} 100%)`,
    color: theme.palette.common.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: theme.spacing(3),
    [theme.breakpoints.up('sm')]: {
        padding: theme.spacing(5, 6),
    },
}));

/** Rounded user avatar displayed in the banner header. */
export const ProfileAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.typography.pxToRem(104),
    height: theme.typography.pxToRem(104),
    borderRadius: theme.typography.pxToRem(16),
    backgroundColor: theme.palette.common.white,
}));

/** Secondary handle subtitle below the user's display name. */
export const HandleText = styled(Typography)(({ theme }) => ({
    marginTop: theme.spacing(0.5),
    opacity: 0.95,
}));

/** High-contrast follow action button inside the gradient banner. */
export const FollowButton = styled(Button)(({ theme }) => ({
    backgroundColor: theme.palette.common.white,
    color: theme.palette.primary.main,
    '&:hover': {
        backgroundColor: theme.palette.secondary.light,
    },
}));

interface StatTileProps {
    clickable?: boolean;
}

/** Metric tile for follower and following counts. */
export const StatTile = styled(Stack, {
    shouldForwardProp: (prop) => prop !== 'clickable',
})<StatTileProps>(({ theme, clickable }) => ({
    padding: theme.spacing(2.5, 3),
    borderRadius: theme.typography.pxToRem(12),
    backgroundColor: theme.palette.secondary.light,
    border: `1px solid ${theme.palette.divider}`,
    minWidth: theme.typography.pxToRem(150),
    ...(clickable && {
        cursor: 'pointer',
        transition: 'border-color 0.2s',
        '&:hover': {
            borderColor: theme.palette.primary.main,
        },
    }),
}));

/** Icon container badge inside a connection stat tile. */
export const StatIconBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(1.5),
    borderRadius: theme.typography.pxToRem(10),
    display: 'flex',
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.primary.main,
}));

/** External link aligned with a trailing open-in-new icon. */
export const ExternalLink = styled(Link)(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
}));

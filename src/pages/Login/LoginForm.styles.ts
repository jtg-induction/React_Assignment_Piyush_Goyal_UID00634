import { GitHub } from '@mui/icons-material';
import { Card, CardContent, Stack, styled } from '@mui/material';

export const LoginContainer = styled(Stack)({
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '75vh',
});

export const LoginCard = styled(Card)(({ theme }) => ({
    width: '100%',
    maxWidth: theme.typography.pxToRem(440),
}));

export const LoginCardContent = styled(CardContent)(({ theme }) => ({
    padding: theme.spacing(8),
    '&:last-child': {
        paddingBottom: theme.spacing(8),
    },
}));

export const BrandBadge = styled(Stack)(({ theme }) => ({
    width: theme.typography.pxToRem(50),
    height: theme.typography.pxToRem(50),
    borderRadius: theme.typography.pxToRem(12),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.secondary.light,
    color: theme.palette.primary.main,
}));

export const BrandIcon = styled(GitHub)(({ theme }) => ({
    fontSize: theme.typography.pxToRem(28),
}));

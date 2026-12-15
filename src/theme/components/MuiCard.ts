import type { Components, Theme } from '@mui/material/styles';

export const MuiCard: Components<Theme>['MuiCard'] = {
    defaultProps: {
        elevation: 0,
    },
    styleOverrides: {
        root: ({ theme }) => ({
            borderRadius: theme.typography.pxToRem(16),
            border: `1px solid ${theme.palette.divider}`,
        }),
    },
};

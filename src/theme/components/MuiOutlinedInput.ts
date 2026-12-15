import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import type { Components, Theme } from '@mui/material/styles';

export const MuiOutlinedInput: Components<Theme>['MuiOutlinedInput'] = {
    styleOverrides: {
        root: ({ theme }) => ({
            borderRadius: theme.typography.pxToRem(6),
            backgroundColor: theme.palette.background.default,
            [`& .${outlinedInputClasses.notchedOutline}`]: {
                borderColor: theme.palette.divider,
            },
        }),
    },
};

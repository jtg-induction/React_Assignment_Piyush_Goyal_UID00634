import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import type { Components, Theme } from '@mui/material/styles';

import InterBoldWoff2 from '@assets/fonts/inter/inter-bold.woff2';
import InterMediumWoff2 from '@assets/fonts/inter/inter-medium.woff2';
import InterRegularWoff2 from '@assets/fonts/inter/inter-regular.woff2';
import InterSemiBoldWoff2 from '@assets/fonts/inter/inter-semibold.woff2';
import { COLORS } from '@constants';

export const components: Components<Theme> = {
    MuiCssBaseline: {
        styleOverrides: {
            html: {
                fontSize: '62.5%',
            },
            '@font-face': [
                {
                    fontFamily: 'Inter',
                    fontStyle: 'normal',
                    fontDisplay: 'swap',
                    fontWeight: 400,
                    src: `url(${InterRegularWoff2}) format('woff2')`,
                },
                {
                    fontFamily: 'Inter',
                    fontStyle: 'normal',
                    fontDisplay: 'swap',
                    fontWeight: 500,
                    src: `url(${InterMediumWoff2}) format('woff2')`,
                },
                {
                    fontFamily: 'Inter',
                    fontStyle: 'normal',
                    fontDisplay: 'swap',
                    fontWeight: 600,
                    src: `url(${InterSemiBoldWoff2}) format('woff2')`,
                },
                {
                    fontFamily: 'Inter',
                    fontStyle: 'normal',
                    fontDisplay: 'swap',
                    fontWeight: 700,
                    src: `url(${InterBoldWoff2}) format('woff2')`,
                },
            ],
        },
    },
    MuiAppBar: {
        defaultProps: {
            position: 'sticky',
            elevation: 0,
        },
        styleOverrides: {
            root: ({ theme }) => ({
                backgroundColor: theme.palette.grey[900],
                color: theme.palette.common.white,
            }),
        },
    },
    MuiToolbar: {
        defaultProps: {
            disableGutters: true,
        },
        styleOverrides: {
            root: ({ theme }) => ({
                minHeight: theme.typography.pxToRem(64),
            }),
        },
    },
    MuiCard: {
        defaultProps: {
            elevation: 0,
        },
        styleOverrides: {
            root: ({ theme }) => ({
                borderRadius: theme.typography.pxToRem(16),
                border: `1px solid ${theme.palette.divider}`,
            }),
        },
    },
    MuiCardContent: {
        styleOverrides: {
            root: ({ theme }) => ({
                padding: theme.spacing(8),
                '&:last-child': {
                    paddingBottom: theme.spacing(8),
                },
            }),
        },
    },
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: ({ theme }) => ({
                borderRadius: theme.typography.pxToRem(8),
                padding: `${theme.typography.pxToRem(8)} ${theme.typography.pxToRem(18)}`,
            }),
        },
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: ({ theme }) => ({
                borderRadius: theme.typography.pxToRem(10),
                backgroundColor: COLORS.BACKGROUND.PAPER,

                [`& .${outlinedInputClasses.notchedOutline}`]: {
                    borderColor: COLORS.BORDER.INPUT,
                },
            }),
        },
    },
};

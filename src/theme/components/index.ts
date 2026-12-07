import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import type { Components } from '@mui/material/styles';

import InterBoldWoff2 from '@assets/fonts/inter/inter-bold.woff2';
import InterMediumWoff2 from '@assets/fonts/inter/inter-medium.woff2';
import InterRegularWoff2 from '@assets/fonts/inter/inter-regular.woff2';
import InterSemiBoldWoff2 from '@assets/fonts/inter/inter-semibold.woff2';
import { COLORS } from '@constants';
import { typography } from '@theme';

const { typographyUtil } = typography;

export const components: Components = {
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
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: {
                borderRadius: typographyUtil.pxToRem(8),
                padding: `${typographyUtil.pxToRem(8)} ${typographyUtil.pxToRem(18)}`,
            },
        },
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: {
                borderRadius: typographyUtil.pxToRem(10),
                backgroundColor: COLORS.BACKGROUND.PAPER,

                [`& .${outlinedInputClasses.notchedOutline}`]: {
                    borderColor: COLORS.BORDER.INPUT,
                },
            },
        },
    },
};

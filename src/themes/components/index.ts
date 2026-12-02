import type { Components } from '@mui/material/styles';

import { COLORS } from '@constants';

import { typography } from '../foundations/typography';

const { typographyUtil } = typography;

export const components: Components = {
    MuiCssBaseline: {
        styleOverrides: {
            html: {
                fontSize: '62.5%',
            },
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
                '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: COLORS.BORDER.INPUT,
                },
            },
        },
    },
};

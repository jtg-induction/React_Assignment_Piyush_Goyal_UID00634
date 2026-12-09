import type { PaletteOptions } from '@mui/material/styles';

import { COLORS } from '@constants';

/* Custom Palette */
export const palette: PaletteOptions = {
    mode: 'light',

    primary: {
        main: COLORS.PRIMARY.MAIN,
    },
    background: {
        default: COLORS.BACKGROUND.DEFAULT,
        paper: COLORS.BACKGROUND.PAPER,
    },
    text: {
        primary: COLORS.TEXT.PRIMARY,
        secondary: COLORS.TEXT.SECONDARY,
    },
    divider: COLORS.BORDER.LIGHT,
    error: {
        main: COLORS.STATUS.ERROR,
    },
    success: {
        main: COLORS.STATUS.SUCCESS,
    },
};

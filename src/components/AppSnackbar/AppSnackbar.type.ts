import type { AlertColor } from '@mui/material';

export type AppSnackbarProps = {
    open: boolean;
    message: string;
    severity?: AlertColor;
    onClose: () => void;
};

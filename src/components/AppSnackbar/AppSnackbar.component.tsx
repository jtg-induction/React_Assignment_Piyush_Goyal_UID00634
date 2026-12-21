import type { SyntheticEvent } from 'react';

import { Alert, Snackbar, type SnackbarCloseReason } from '@mui/material';

import { SNACKBAR_AUTO_HIDE_DURATION_MS } from '@constants';

import type { AppSnackbarProps } from './AppSnackbar.type';

export const AppSnackbar = (props: AppSnackbarProps) => {
    const { open, message, severity = 'info', onClose } = props;

    const handleClose = (
        _event?: SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') return;
        onClose();
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={SNACKBAR_AUTO_HIDE_DURATION_MS}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert onClose={handleClose} severity={severity} variant="filled">
                {message}
            </Alert>
        </Snackbar>
    );
};

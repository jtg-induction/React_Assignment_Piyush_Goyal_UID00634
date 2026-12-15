import type { SyntheticEvent } from 'react';

import { Alert, Snackbar, type SnackbarCloseReason } from '@mui/material';

import { hideSnackbar, useAppDispatch, useAppSelector } from '@store';

export const AppSnackbar = () => {
    const dispatch = useAppDispatch();
    const { open, message, severity } = useAppSelector(
        (state) => state.ui.snackbar,
    );

    const handleClose = (
        _event?: SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') return;
        dispatch(hideSnackbar());
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={4000}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert onClose={handleClose} severity={severity} variant="filled">
                {message}
            </Alert>
        </Snackbar>
    );
};

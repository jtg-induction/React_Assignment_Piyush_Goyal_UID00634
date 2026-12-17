import { AppSnackbar as AppSnackbarComponent } from '@components';
import { hideSnackbar, useAppDispatch, useAppSelector } from '@store';

export const AppSnackbar = () => {
    const dispatch = useAppDispatch();
    const { open, message, severity } = useAppSelector(
        (state) => state.ui.snackbar,
    );

    const handleClose = () => {
        dispatch(hideSnackbar());
    };

    return (
        <AppSnackbarComponent
            open={open}
            message={message}
            severity={severity}
            onClose={handleClose}
        />
    );
};

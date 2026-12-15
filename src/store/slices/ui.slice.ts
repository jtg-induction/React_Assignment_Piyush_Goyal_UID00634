import {
    createSlice,
    isRejectedWithValue,
    type PayloadAction,
} from '@reduxjs/toolkit';

export type SnackbarSeverity = 'error' | 'success' | 'info' | 'warning';

type UIState = {
    snackbar: {
        open: boolean;
        message: string;
        severity: SnackbarSeverity;
    };
};

const initialState: UIState = {
    snackbar: {
        open: false,
        message: '',
        severity: 'error',
    },
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        showSnackbar: (
            state,
            action: PayloadAction<{
                message: string;
                severity?: SnackbarSeverity;
            }>,
        ) => {
            state.snackbar = {
                open: true,
                message: action.payload.message,
                severity: action.payload.severity ?? 'info',
            };
        },
        hideSnackbar: (state) => {
            state.snackbar.open = false;
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(isRejectedWithValue, (state, action) => {
            if (typeof action.payload === 'string' && action.payload) {
                state.snackbar = {
                    open: true,
                    message: action.payload,
                    severity: 'error',
                };
            }
        });
    },
});

export const { showSnackbar, hideSnackbar } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;

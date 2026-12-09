import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { CssBaseline, type Theme, ThemeProvider } from '@mui/material';

import type { Store } from '@reduxjs/toolkit';

export interface AppProviderProps extends PropsWithChildren {
    store: Store;
    theme: Theme;
}

export const AppProviders = ({ children, store, theme }: AppProviderProps) => (
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    </Provider>
);

import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { CssBaseline, type Theme, ThemeProvider } from '@mui/material';

import type { Store } from '@reduxjs/toolkit';

export type AppProviderProps = PropsWithChildren<{
    store: Store;
    theme: Theme;
}>;

export const AppProviders = (props: AppProviderProps) => {
    const { children, store, theme } = props;

    return (
        <Provider store={store}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </Provider>
    );
};

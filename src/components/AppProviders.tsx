import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { store } from '@store';
import { theme } from '@theme';

/**
 * Wraps the application with the Redux store, MUI theme, and baseline CSS reset.
 */
export const AppProviders = ({ children }: PropsWithChildren) => (
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    </Provider>
);

import { Provider } from 'react-redux';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { AppRouter } from '@routes';
import { store } from '@stores';
import { theme } from '@themes';

import '@assets/fonts/inter/inter.css';

export const App = () => (
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppRouter />
        </ThemeProvider>
    </Provider>
);

import { Provider } from 'react-redux';
import { store } from 'stores';
import { theme } from 'themes';

import { CssBaseline, ThemeProvider } from '@mui/material';

import '@assets/fonts/inter/inter.css';

export const App = () => (
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <h1>Hello World</h1>
        </ThemeProvider>
    </Provider>
);

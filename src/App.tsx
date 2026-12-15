import { AppSnackbar } from '@components';
import { AppProviders } from '@provider';
import { AppRouter } from '@routes';
import { store } from '@store';
import { theme } from '@theme';

export const App = () => (
    <AppProviders store={store} theme={theme}>
        <AppRouter />
        <AppSnackbar />
    </AppProviders>
);

import { AppProviders } from '@components';
import { AppRouter } from '@routes';

export const App = () => (
    <AppProviders>
        <AppRouter />
    </AppProviders>
);

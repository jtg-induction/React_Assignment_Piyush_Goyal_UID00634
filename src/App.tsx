import { AppProviders } from '@provider';
import { store } from '@store';
import { theme } from '@theme';

export const App = () => (
    <AppProviders store={store} theme={theme}>
        <h1>Hello World</h1>
    </AppProviders>
);

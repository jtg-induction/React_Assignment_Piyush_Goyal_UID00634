import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constants';
import { LoginContainer } from '@containers';
import { AppLayout } from '@layouts';
import { NotFoundPage, ProfilePage, SuggestionsPage } from '@pages';

import { ProtectedRoute } from './ProtectedRoute';

/**
 * Configures client-side application routes for public and protected pages.
 */
export const AppRouter = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<AppLayout />}>
                <Route path={ROUTES.LOGIN} element={<LoginContainer />} />
                <Route element={<ProtectedRoute />}>
                    <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
                    <Route
                        path={ROUTES.SUGGESTIONS}
                        element={<SuggestionsPage />}
                    />
                </Route>
                <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
            </Route>
        </Routes>
    </BrowserRouter>
);

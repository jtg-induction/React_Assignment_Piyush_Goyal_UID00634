import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from '@components';
import { ROUTES } from '@constants';
import {
    LoginPage,
    NotFoundPage,
    ProfilePage,
    SuggestionsPage,
    UserSearchPage,
} from '@pages';

import { ProtectedRoute } from './ProtectedRoute';

/**
 * Configures client-side application routes for public and protected pages.
 */
export const AppRouter = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<AppLayout />}>
                <Route path={ROUTES.ROOT} element={<UserSearchPage />} />
                <Route
                    path={ROUTES.ROOT}
                    element={<Navigate to={ROUTES.LOGIN} replace />}
                />
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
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

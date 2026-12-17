import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constants';
import { AppLayout } from '@layouts';
import {
    Login,
    NotFoundPage,
    ProfilePage,
    SearchResults,
    SuggestionPage,
} from '@pages';

import { GuestRoute } from './GuestRoute';
import { ProtectedRoute } from './ProtectedRoute';

export const AppRouter = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<AppLayout />}>
                <Route path={ROUTES.ROOT} element={<SearchResults />} />

                <Route element={<GuestRoute />}>
                    <Route path={ROUTES.LOGIN} element={<Login />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

                    <Route
                        path={ROUTES.SUGGESTIONS}
                        element={<SuggestionPage />}
                    />
                </Route>

                <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
            </Route>
        </Routes>
    </BrowserRouter>
);

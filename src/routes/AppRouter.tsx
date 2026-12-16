import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constants';
import {
    LoginForm,
    Profile,
    Suggestions,
    UserSearchResults,
} from '@containers';
import { AppLayout } from '@layouts';
import { NotFoundPage } from '@pages';

import { ProtectedRoute } from './ProtectedRoute';

export const AppRouter = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<AppLayout />}>
                <Route path={ROUTES.ROOT} element={<UserSearchResults />} />
                <Route path={ROUTES.LOGIN} element={<LoginForm />} />
                <Route element={<ProtectedRoute />}>
                    <Route path={ROUTES.PROFILE} element={<Profile />} />
                    <Route
                        path={ROUTES.SUGGESTIONS}
                        element={<Suggestions />}
                    />
                </Route>
                <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
            </Route>
        </Routes>
    </BrowserRouter>
);

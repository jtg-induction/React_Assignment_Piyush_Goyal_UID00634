import { Navigate, Outlet } from 'react-router-dom';

import { ROUTES } from '@constants';
import { useAppSelector } from '@store';

/**
 * Route guard that redirects unauthenticated users to the login page.
 */
export const ProtectedRoute = () => {
    const user = useAppSelector((state) => state.auth.user);

    if (!user) {
        return <Navigate replace to={ROUTES.LOGIN} />;
    }

    return <Outlet />;
};

import { Navigate, Outlet } from 'react-router-dom';

import { ROUTES } from '@constants';
import { useAppSelector } from '@store';

/**
 * Route guard that redirects authenticated users to their profile page.
 */
export const GuestRoute = () => {
    const user = useAppSelector((state) => state.auth.user);

    if (user) {
        return <Navigate replace to={ROUTES.PROFILE} />;
    }

    return <Outlet />;
};

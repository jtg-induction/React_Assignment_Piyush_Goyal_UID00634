import { Navigate, Outlet } from 'react-router-dom';

import { ROUTES } from '@constants';
import { useAppSelector } from '@stores';

export const ProtectedRoute = () => {
    const user = useAppSelector((state) => state.auth.user);

    if (!user) {
        return <Navigate replace to={ROUTES.LOGIN} />;
    }

    return <Outlet />;
};

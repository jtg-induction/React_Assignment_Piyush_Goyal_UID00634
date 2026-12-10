import { useEffect, useState } from 'react';

import type { FormEvent } from 'react';
import { Navigate } from 'react-router-dom';

import { LoginForm } from '@components';
import { ROUTES } from '@constants';
import {
    clearAuthError,
    loginUser,
    useAppDispatch,
    useAppSelector,
} from '@store';

import { validateLogin, type ValidationErrors } from './Login.util';

/**
 * Container page that manages login form state, input validation, authentication
 * dispatch, and post-login redirection.
 */
export const LoginPage = () => {
    const dispatch = useAppDispatch();
    const { user, loading, error } = useAppSelector((state) => state.auth);

    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');
    const [showToken, setShowToken] = useState(false);
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(
        () => () => {
            dispatch(clearAuthError());
        },
        [dispatch],
    );

    if (user) {
        return <Navigate to={ROUTES.PROFILE} replace />;
    }

    const handleUsernameChange = (value: string) => {
        setUsername(value);
        if (errors.username) {
            setErrors((prev) => ({ ...prev, username: undefined }));
        }
        if (error) {
            dispatch(clearAuthError());
        }
    };

    const handleTokenChange = (value: string) => {
        setToken(value);
        if (errors.token) {
            setErrors((prev) => ({ ...prev, token: undefined }));
        }
        if (error) {
            dispatch(clearAuthError());
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors = validateLogin(username, token);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        void dispatch(loginUser({ username, token }));
    };

    return (
        <LoginForm
            username={username}
            token={token}
            showToken={showToken}
            usernameError={errors.username}
            tokenError={errors.token}
            loading={loading}
            authError={error}
            onUsernameChange={handleUsernameChange}
            onTokenChange={handleTokenChange}
            onToggleShowToken={() => setShowToken((prev) => !prev)}
            onSubmit={handleSubmit}
        />
    );
};

import { useEffect, useState } from 'react';

import type { FormEvent } from 'react';
import { Navigate } from 'react-router-dom';

import { GitHub } from '@mui/icons-material';
import { Box, Card, Container, Stack, Typography } from '@mui/material';

import {
    AuthForm,
    type AuthFormFieldConfig,
    VisibilityToggle,
} from '@components';
import { ROUTES } from '@constants';
import {
    clearAuthError,
    loginUser,
    useAppDispatch,
    useAppSelector,
} from '@store';

import {
    type LoginValues,
    validateLogin,
    type ValidationErrors,
} from './Login.util';

/**
 * Container managing login state, validation, authentication dispatch,
 * and post-login redirection.
 */
export const LoginContainer = () => {
    const dispatch = useAppDispatch();
    const { user, loading, error } = useAppSelector((state) => state.auth);

    const [values, setValues] = useState<LoginValues>({
        username: '',
        token: '',
    });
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

    const handleFieldChange = (field: keyof LoginValues, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
        if (error) {
            dispatch(clearAuthError());
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors = validateLogin(values);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        void dispatch(loginUser(values));
    };

    const fields: AuthFormFieldConfig[] = [
        {
            id: 'username',
            label: 'GitHub Username',
            placeholder: 'octocat',
            autoComplete: 'username',
            value: values.username,
            error: errors.username,
            onChange: (value) => handleFieldChange('username', value),
        },
        {
            id: 'token',
            label: 'Personal Access Token',
            type: showToken ? 'text' : 'password',
            placeholder: 'ghp_xxxxxxxxxxxxxxxxxxxx',
            autoComplete: 'current-password',
            value: values.token,
            error: errors.token,
            onChange: (value) => handleFieldChange('token', value),
            endAdornment: (
                <VisibilityToggle
                    visible={showToken}
                    onToggle={() => setShowToken((prev) => !prev)}
                    disabled={loading}
                />
            ),
        },
    ];

    return (
        <Container maxWidth="xs">
            <Stack spacing={4} justifyContent="center" minHeight="75vh">
                <Stack spacing={2} alignItems="center" textAlign="center">
                    <GitHub fontSize="large" />
                    <Typography variant="h3" component="h1">
                        Sign in to GitHub Explorer
                    </Typography>
                </Stack>

                <Card variant="outlined">
                    <Box p={6}>
                        <AuthForm
                            fields={fields}
                            submitLabel="Sign in"
                            loadingLabel="Signing in..."
                            loading={loading}
                            error={error}
                            onSubmit={handleSubmit}
                        />
                    </Box>
                </Card>
            </Stack>
        </Container>
    );
};

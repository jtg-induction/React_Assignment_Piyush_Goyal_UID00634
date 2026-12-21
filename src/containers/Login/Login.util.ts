export type LoginValues = {
    username: string;
    token: string;
};

export type ValidationErrors = Partial<Record<keyof LoginValues, string>>;

/**
 * Validates that the GitHub username and Personal Access Token fields are provided.
 */
export const validateLogin = ({
    username,
    token,
}: LoginValues): ValidationErrors => {
    const errors: ValidationErrors = {};

    if (!username.trim()) errors.username = 'Username is required!';

    if (!token.trim()) errors.token = 'Personal access token is required!';

    return errors;
};

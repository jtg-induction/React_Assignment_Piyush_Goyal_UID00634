export type LoginValues = {
    username: string;
    token: string;
};

export type ValidationErrors = Partial<Record<keyof LoginValues, string>>;

/**
 * Validates the GitHub username and Personal Access Token inputs before submission.
 */
export const validateLogin = ({
    username,
    token,
}: LoginValues): ValidationErrors => {
    const errors: ValidationErrors = {};
    const trimmedUser = username.trim();
    const trimmedToken = token.trim();

    if (!trimmedUser) {
        errors.username = 'Username is required';
    } else if (trimmedUser.length < 2 || trimmedUser.length > 39) {
        errors.username = 'Username must be between 2 and 39 characters';
    } else if (
        !/^[a-zA-Z0-9-]+$/.test(trimmedUser) ||
        trimmedUser.startsWith('-') ||
        trimmedUser.endsWith('-') ||
        trimmedUser.includes('--')
    ) {
        errors.username = 'Only letters, numbers, and single hyphens allowed';
    }

    if (!trimmedToken) {
        errors.token = 'Personal Access Token is required';
    } else if (
        (!trimmedToken.startsWith('ghp_') &&
            !trimmedToken.startsWith('github_pat_')) ||
        trimmedToken.length < 20
    ) {
        errors.token =
            'Enter a valid GitHub PAT (starts with ghp_ or github_pat_)';
    }

    return errors;
};

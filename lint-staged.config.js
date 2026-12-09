/* This configuration applies Prettier formatting and ESLint linting to all staged `.ts` and `.tsx` files */
export default {
    '*.{ts,tsx}': ['eslint --fix', 'prettier --write'],
    '*.{json,css,md,yml,yaml}': ['prettier --write'],
};

import { Box, Button, Stack, TextField } from '@mui/material';

import type { AuthFormProps } from './AuthForm.type';

/**
 * Reusable authentication form for rendering configurable credential fields.
 */
export const AuthForm = (props: AuthFormProps) => {
    const {
        fields,
        submitLabel = 'Submit',
        loadingLabel = 'Submitting...',
        loading = false,
        onSubmit,
    } = props;
    return (
        <Box component="form" onSubmit={onSubmit} noValidate>
            <Stack spacing={4}>
                {fields.map(
                    ({ error, onChange, endAdornment, ...fieldProps }) => (
                        <TextField
                            key={fieldProps.id}
                            fullWidth
                            disabled={loading}
                            onChange={(e) => onChange(e.target.value)}
                            error={Boolean(error)}
                            helperText={error}
                            slotProps={
                                endAdornment
                                    ? {
                                          input: {
                                              endAdornment,
                                          },
                                      }
                                    : undefined
                            }
                            {...fieldProps}
                        />
                    ),
                )}

                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={loading}
                >
                    {loading ? loadingLabel : submitLabel}
                </Button>
            </Stack>
        </Box>
    );
};

import { Alert, Box, Button, Stack, TextField } from '@mui/material';

import type { AuthFormProps } from './AuthForm.type';

/**
 * Reusable authentication form for rendering configurable credential fields.
 */
export const AuthForm = ({
    fields,
    submitLabel = 'Submit',
    loadingLabel = 'Submitting...',
    loading = false,
    error,
    onSubmit,
}: AuthFormProps) => (
    <Box component="form" onSubmit={onSubmit} noValidate>
        <Stack spacing={4}>
            {fields.map((field) => (
                <TextField
                    key={field.id}
                    id={field.id}
                    label={field.label}
                    type={field.type ?? 'text'}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    fullWidth
                    disabled={loading}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    error={Boolean(field.error)}
                    helperText={field.error}
                    slotProps={
                        field.endAdornment
                            ? {
                                  input: {
                                      endAdornment: field.endAdornment,
                                  },
                              }
                            : undefined
                    }
                />
            ))}

            {error && <Alert severity="error">{error}</Alert>}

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

import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment } from '@mui/material';

import type { VisibilityToggleProps } from './VisibilityToggle.type';

/**
 * Reusable end-adornment toggle for showing or hiding sensitive input values.
 */
export const VisibilityToggle = (props: VisibilityToggleProps) => {
    const { visible, onToggle, disabled = false, ariaLabel } = props;
    return (
        <InputAdornment position="end">
            <IconButton
                type="button"
                aria-label={
                    ariaLabel ?? (visible ? 'Hide value' : 'Show value')
                }
                onClick={onToggle}
                disabled={disabled}
                edge="end"
            >
                {visible ? <VisibilityOff /> : <Visibility />}
            </IconButton>
        </InputAdornment>
    );
};

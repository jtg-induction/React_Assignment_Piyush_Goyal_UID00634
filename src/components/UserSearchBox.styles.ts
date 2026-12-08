import { outlinedInputClasses, styled, TextField } from '@mui/material';

/** Dark-themed search input styled to match the application header. */
export const SearchField = styled(TextField)(({ theme }) => ({
    width: theme.typography.pxToRem(260),
    [`& .${outlinedInputClasses.root}`]: {
        backgroundColor: theme.palette.grey[800],
        color: theme.palette.common.white,
    },
    [`& .${outlinedInputClasses.notchedOutline}`]: {
        borderColor: theme.palette.grey[700],
    },
    '& .MuiInputAdornment-root .MuiSvgIcon-root, & .MuiAutocomplete-clearIndicator':
        {
            color: theme.palette.grey[400],
        },
}));

import { outlinedInputClasses, styled, TextField } from '@mui/material';

export const SearchField = styled(TextField)(({ theme }) => ({
    width: theme.typography.pxToRem(260),
    [`& .${outlinedInputClasses.root}`]: {
        backgroundColor: theme.palette.background.default,
    },
}));

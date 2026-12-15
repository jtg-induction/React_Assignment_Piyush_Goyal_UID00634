import {
    Box,
    DialogContent,
    DialogTitle,
    ListItemButton,
    styled,
} from '@mui/material';

/** Dialog header bar aligning the title and close icon button. */
export const StyledDialogTitle = styled(DialogTitle)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

/** Scrollable dialog body holding the infinite-scroll connections list. */
export const StyledDialogContent = styled(DialogContent)(({ theme }) => ({
    padding: 0,
    height: theme.typography.pxToRem(400),
    maxHeight: '60vh',
}));

/** Clickable row item for a follower or following account. */
export const UserRowButton = styled(ListItemButton)(({ theme }) => ({
    padding: theme.spacing(1.5, 3),
}));

/** Centered wrapper for loading spinners. */
export const LoaderBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    padding: theme.spacing(2.5, 0),
}));

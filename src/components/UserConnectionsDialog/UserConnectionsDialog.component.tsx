import { useId } from 'react';

import InfiniteScroll from 'react-infinite-scroll-component';

import { Close } from '@mui/icons-material';
import {
    Alert,
    Avatar,
    Box,
    CircularProgress,
    Dialog,
    IconButton,
    List,
    ListItemAvatar,
    ListItemText,
    Typography,
} from '@mui/material';

import {
    LoaderBox,
    StyledDialogContent,
    StyledDialogTitle,
    UserRowButton,
} from './UserConnectionsDialog.style';
import type { UserConnectionsDialogProps } from './UserConnectionsDialog.type';

export const UserConnectionsDialog = ({
    open,
    onClose,
    type,
    totalCount,
    users,
    loading,
    error,
    hasMore,
    onLoadMore,
    onUserSelect,
}: UserConnectionsDialogProps) => {
    const scrollContainerId = useId();
    const title = type === 'followers' ? 'Followers' : 'Following';

    return (
        <Dialog
            open={open}
            onClose={onClose}
            scroll="paper"
            fullWidth
            maxWidth="xs"
        >
            <StyledDialogTitle>
                <Typography variant="h4" component="span">
                    {title} ({totalCount.toLocaleString()})
                </Typography>
                <IconButton aria-label="Close" onClick={onClose} size="small">
                    <Close />
                </IconButton>
            </StyledDialogTitle>

            <StyledDialogContent id={scrollContainerId} dividers>
                {error && (
                    <Box p={3}>
                        <Alert severity="error">{error}</Alert>
                    </Box>
                )}

                {!error && !loading && users.length === 0 && (
                    <Box p={4} textAlign="center">
                        <Typography variant="body2" color="text.secondary">
                            No {type} found.
                        </Typography>
                    </Box>
                )}

                {loading && users.length === 0 && (
                    <LoaderBox>
                        <CircularProgress size={24} />
                    </LoaderBox>
                )}

                {users.length > 0 && (
                    <InfiniteScroll
                        dataLength={users.length}
                        next={onLoadMore}
                        hasMore={hasMore}
                        scrollThreshold={0.8}
                        scrollableTarget={scrollContainerId}
                        style={{ overflow: 'visible' }}
                        loader={
                            <LoaderBox>
                                <CircularProgress size={24} />
                            </LoaderBox>
                        }
                    >
                        <List disablePadding>
                            {users.map((item) => (
                                <UserRowButton
                                    key={item.id}
                                    onClick={() => onUserSelect(item.login)}
                                >
                                    <ListItemAvatar>
                                        <Avatar
                                            src={item.avatar_url}
                                            alt={item.login}
                                        />
                                    </ListItemAvatar>
                                    <ListItemText primary={`@${item.login}`} />
                                </UserRowButton>
                            ))}
                        </List>
                    </InfiniteScroll>
                )}
            </StyledDialogContent>
        </Dialog>
    );
};

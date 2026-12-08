import { useCallback, useEffect, useState } from 'react';

import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate } from 'react-router-dom';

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

import type { GitHubUserSummary } from '@app-types';
import { ROUTES } from '@constants';
import { type ConnectionType, fetchUserConnections } from '@services';
import { useAppSelector } from '@store';

import {
    LoaderBox,
    StyledDialogContent,
    StyledDialogTitle,
    UserRowButton,
} from './UserConnectionsDialog.styles';

const PAGE_SIZE = 30;
const SCROLL_CONTAINER_ID = 'connections-scroll-target';

interface UserConnectionsDialogProps {
    open: boolean;
    onClose: () => void;
    username: string;
    type: ConnectionType;
    totalCount: number;
}

/**
 * Modal dialog displaying a paginated list of a user's followers or following
 * accounts with infinite scroll prefetching.
 */
export const UserConnectionsDialog = ({
    open,
    onClose,
    username,
    type,
    totalCount,
}: UserConnectionsDialogProps) => {
    const navigate = useNavigate();
    const token = useAppSelector((state) => state.auth.token);

    const [users, setUsers] = useState<GitHubUserSummary[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!open) {
            setUsers([]);
            setPage(1);
            setHasMore(true);
            setError(null);
            return;
        }

        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetchUserConnections(username, type, page, token, controller.signal)
            .then((data) => {
                setUsers((prev) => (page === 1 ? data : [...prev, ...data]));
                setHasMore(
                    data.length === PAGE_SIZE && page * PAGE_SIZE < totalCount,
                );
                setLoading(false);
            })
            .catch((err: unknown) => {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                setError(
                    err instanceof Error
                        ? err.message
                        : `Failed to load ${type}.`,
                );
                setLoading(false);
            });

        return () => controller.abort();
    }, [open, username, type, page, token, totalCount]);

    const handleLoadMore = useCallback(() => {
        setPage((prev) => prev + 1);
    }, []);

    const handleUserClick = (login: string) => {
        onClose();
        void navigate(`${ROUTES.ROOT}?user=${encodeURIComponent(login)}`);
    };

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

            <StyledDialogContent id={SCROLL_CONTAINER_ID} dividers>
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
                        next={handleLoadMore}
                        hasMore={hasMore}
                        scrollThreshold={0.8}
                        scrollableTarget={SCROLL_CONTAINER_ID}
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
                                    onClick={() => handleUserClick(item.login)}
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

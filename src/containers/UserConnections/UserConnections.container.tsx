import { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import type { GitHubUserSummary } from '@app-types';
import { UserConnectionsDialog } from '@components';
import { GITHUB_API_ERRORS, ROUTES } from '@constants';
import { GITHUB_API_DEFAULTS } from '@constants';
import { fetchUserConnections } from '@services';
import { showSnackbar, useAppDispatch, useAppSelector } from '@store';

import type { UserConnectionsContainerProps } from './UserConnections.type';

export const UserConnections = ({
    open,
    onClose,
    username,
    type,
    totalCount,
}: UserConnectionsContainerProps) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const token = useAppSelector((state) => state.auth.token);

    const [users, setUsers] = useState<GitHubUserSummary[]>([]);
    const [page, setPage] = useState(1);
    const [hasMorePages, setHasMorePages] = useState(true);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!open) return;
        setUsers([]);
        setPage(1);
        setHasMorePages(true);
    }, [open, username, type]);

    useEffect(() => {
        if (!open) return;

        const controller = new AbortController();
        setLoading(true);

        fetchUserConnections(username, type, page, token, controller.signal)
            .then((data) => {
                setUsers((prev) => (page === 1 ? data : [...prev, ...data]));
                setHasMorePages(data.length === GITHUB_API_DEFAULTS.PER_PAGE);
                setLoading(false);
            })
            .catch((err: unknown) => {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                dispatch(
                    showSnackbar({
                        message:
                            err instanceof Error
                                ? err.message
                                : GITHUB_API_ERRORS.FETCH_CONNECTIONS(type),
                        severity: 'error',
                    }),
                );
                setLoading(false);
            });

        return () => controller.abort();
    }, [dispatch, open, username, type, page, token]);

    const hasMore = hasMorePages && users.length < totalCount;

    const handleLoadMore = () => {
        if (!loading && hasMore) {
            setPage((prev) => prev + 1);
        }
    };

    const handleUserSelect = (login: string) => {
        onClose();
        void navigate(`${ROUTES.ROOT}?user=${encodeURIComponent(login)}`);
    };

    return (
        <UserConnectionsDialog
            open={open}
            onClose={onClose}
            type={type}
            totalCount={totalCount}
            users={users}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
            onUserSelect={handleUserSelect}
        />
    );
};

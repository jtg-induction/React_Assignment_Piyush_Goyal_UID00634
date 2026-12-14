import { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import type { GitHubUserSummary } from '@app-types';
import { UserConnectionsDialog } from '@components';
import { ROUTES } from '@constants';
import { fetchUserConnections } from '@services';
import { useAppSelector } from '@store';

import type { UserConnectionsContainerProps } from './UserConnections.type';

const PAGE_SIZE = 30;

export const UserConnectionsContainer = ({
    open,
    onClose,
    username,
    type,
    totalCount,
}: UserConnectionsContainerProps) => {
    const navigate = useNavigate();
    const token = useAppSelector((state) => state.auth.token);

    const [users, setUsers] = useState<GitHubUserSummary[]>([]);
    const [page, setPage] = useState(1);
    const [hasMorePages, setHasMorePages] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setUsers([]);
        setPage(1);
        setHasMorePages(true);
        setLoading(false);
        setError(null);
    }, [open, username, type]);

    useEffect(() => {
        if (!open) return;

        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetchUserConnections(username, type, page, token, controller.signal)
            .then((data) => {
                setUsers((prev) => (page === 1 ? data : [...prev, ...data]));
                setHasMorePages(data.length === PAGE_SIZE);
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
    }, [open, username, type, page, token]);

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
            error={error}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
            onUserSelect={handleUserSelect}
        />
    );
};

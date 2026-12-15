import { useEffect, useMemo, useState } from 'react';

import { useNavigate, useSearchParams } from 'react-router-dom';

import { debounce } from '@mui/material/utils';

import type { GitHubUserSummary } from '@app-types';
import { UserSearchBox } from '@components';
import { ROUTES } from '@constants';
import { searchGitHubUsers } from '@services';
import { showSnackbar, useAppDispatch, useAppSelector } from '@store';

const PAGE_SIZE = 30;

export const UserSearch = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const urlUser = searchParams.get('user')?.trim() ?? '';
    const token = useAppSelector((state) => state.auth.token);

    const [inputValue, setInputValue] = useState(urlUser);
    const [debouncedQuery, setDebouncedQuery] = useState(urlUser);
    const [options, setOptions] = useState<GitHubUserSummary[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(false);

    const isSearching = Boolean(debouncedQuery && debouncedQuery !== urlUser);

    const updateDebouncedQuery = useMemo(
        () =>
            debounce((value: string) => {
                setDebouncedQuery(value.trim());
                setPage(1);
            }, 350),
        [],
    );

    useEffect(() => () => updateDebouncedQuery.clear(), [updateDebouncedQuery]);

    useEffect(() => {
        updateDebouncedQuery.clear();
        setInputValue(urlUser);
        setDebouncedQuery(urlUser);
        setPage(1);
    }, [urlUser, updateDebouncedQuery]);

    useEffect(() => {
        if (!isSearching) {
            setOptions([]);
            setHasMore(false);
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        setLoading(true);

        searchGitHubUsers(debouncedQuery, page, token, controller.signal)
            .then(({ items, total_count }) => {
                setOptions((prev) =>
                    page === 1 ? items : [...prev, ...items],
                );
                setHasMore(
                    items.length === PAGE_SIZE &&
                        page * PAGE_SIZE < total_count,
                );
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
                                : 'Failed to search GitHub users.',
                        severity: 'error',
                    }),
                );
                setLoading(false);
            });

        return () => controller.abort();
    }, [debouncedQuery, dispatch, isSearching, page, token]);

    const handleInputChange = (value: string) => {
        setInputValue(value);
        updateDebouncedQuery(value);
    };

    const handleSelectUser = (login: string) => {
        updateDebouncedQuery.clear();
        setInputValue(login);
        setDebouncedQuery(login);
        void navigate(`${ROUTES.ROOT}?user=${encodeURIComponent(login)}`);
    };

    const handleLoadMore = () => {
        if (!loading && hasMore) {
            setPage((prev) => prev + 1);
        }
    };

    return (
        <UserSearchBox
            open={isSearching}
            inputValue={inputValue}
            options={options}
            loading={loading}
            onInputChange={handleInputChange}
            onSelectUser={handleSelectUser}
            onLoadMore={handleLoadMore}
        />
    );
};

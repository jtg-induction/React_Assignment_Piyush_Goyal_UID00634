import { useEffect, useMemo, useState } from 'react';

import { useNavigate, useSearchParams } from 'react-router-dom';

import { debounce } from '@mui/material/utils';

import type { GitHubUserSummary } from '@app-types';
import { UserSearchBox } from '@components';
import { GITHUB_API_ERRORS, ROUTES } from '@constants';
import { GITHUB_API_DEFAULTS, SEARCH_CONFIG } from '@constants';
import { searchGitHubUsers } from '@services';
import { showSnackbar, useAppDispatch, useAppSelector } from '@store';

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
            }, SEARCH_CONFIG.DEBOUNCE_MS),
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
                    items.length === GITHUB_API_DEFAULTS.PER_PAGE &&
                        page * GITHUB_API_DEFAULTS.PER_PAGE < total_count,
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
                                : GITHUB_API_ERRORS.SEARCH_USERS,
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

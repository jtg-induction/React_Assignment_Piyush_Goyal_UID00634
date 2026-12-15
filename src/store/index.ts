export { useAppDispatch, useAppSelector } from './hooks';
export {
    clearSearchedUser,
    followGitHubUser,
    searchGitHubUser,
} from './slices/user.slice';
export { rootReducer, setupStore, store } from './store';
export type { AppDispatch, AppStore, RootState } from './store.type';
export { loginUser, logout } from './slices/auth.slice';
export {
    hideSnackbar,
    showSnackbar,
    type SnackbarSeverity,
} from './slices/ui.slice';

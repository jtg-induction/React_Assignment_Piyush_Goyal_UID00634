import type { ConnectionType } from '@services';

export type UserConnectionsContainerProps = {
    open: boolean;
    onClose: () => void;
    username: string;
    type: ConnectionType;
    totalCount: number;
};

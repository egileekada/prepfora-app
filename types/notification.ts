import { Pagination } from "./pagination";

export interface INotification {
    id: string;
    title: string;
    body: string;
    is_read: boolean;
    user_id?: string | null;
    is_for_admin?: boolean;
    read_by?: string[];
    created_at?: string | null;
    updated_at?: string | null;
}

export interface INotificationsListReturn {
    success: boolean;
    message: string;
    data?: INotification[] | null;
    pagination?: Pagination | null;
}

export interface INotificationSingleReturn {
    success: boolean;
    message: string;
    data?: INotification | null;
    pagination?: Pagination | null;
}

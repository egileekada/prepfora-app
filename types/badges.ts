import { Pagination } from "./pagination";

export interface IBadge {
    id: string;
    code?: string | null;
    title: string;
    description: string;
    image: string;
    points_required: number;
    is_active: boolean;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface IUserBadgeDetailResponse {
    badge: IBadge;
    earned_at?: string | null;
}

export interface IMyBadgesReturn {
    success: boolean;
    message: string;
    data?: IUserBadgeDetailResponse[] | null;
    pagination?: Pagination | null;
}

export interface IAllBadgesReturn {
    success: boolean;
    message: string;
    data?: IBadge[] | null;
    pagination?: Pagination | null;
}

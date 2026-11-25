import { Pagination } from "./pagination";

export interface ILeaderboardEntry {
    rank: number;
    user_id: string;
    first_name: string | null;
    last_name: string | null;
    profile_picture: string | null;
    university: string | null;
    state: string | null;
    exam_type: string;
    best_score: number;
    average_score: number;
    total_exams: number;
    prep_points: number;
    last_exam_at: string | null;
}

export interface ILeaderboardResponse {
    exam_type: string;
    type?: string | null;
    entries: ILeaderboardEntry[];
    current_user?: ILeaderboardEntry | null;
}

export interface ILeaderboardReturn {
    success: boolean;
    message: string;
    data: ILeaderboardResponse;
    pagination?: Pagination | null;
}

export interface ILeaderboardMeReturn {
    success: boolean;
    message: string;
    data: ILeaderboardEntry | null;
}

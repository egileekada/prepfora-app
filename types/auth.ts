
export interface IAuth {
    email: string;
    referral_code?: string | null;
    affiliate_code?: string | null;
}

export interface IAuthOtp {
    email: string;
    otp: string;
}

export interface IGoogleAuthPayload {
    id_token?: string | null;
    email?: string | null;
    first_name?: string | null;
    last_name?: string | null;
    referral_code?: string | null;
    affiliate_code?: string | null;
}

export interface IAuthUser {
    first_name: string,
    last_name: string,
    state: string,
    university: string,
    phone: string,
    current_examination_date: string,
    examinations: string[],
    current_expectation: string
}

export interface IUniversity {
    abbreviation: string
    city: string
    name: string
    state: string
    type: string | null
    website: string
}

export interface IFileUploadResponse {
    url: string;
    key: string;
    file_name: string;
    content_type: string;
    size: number;
}

export interface IUserProfile {
    id: string;
    first_name: string | null;
    last_name: string | null;
    email: string;
    state: string | null;
    phone: string | null;
    current_examination_date: string | null;
    university: string | null;
    examinations: string[] | null;
    current_expectation: string | null;
    prep_points: number | null;
    best_score: number | null;
    profile_picture?: string | null;
    referral_code?: string | null;
}

export interface IUserBestScoreResponse {
    user_id: string;
    best_score: number;
}

export interface IUpdateUserPayload {
    first_name?: string | null;
    last_name?: string | null;
    state?: string | null;
    university?: string | null;
    examinations?: string[] | null;
    current_expectation?: string | null;
    phone?: string | null;
    current_examination_date?: string | null;
    profile_picture?: string | null;
    referral_code?: string | null;
}

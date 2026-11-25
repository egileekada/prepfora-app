"use client";

import { URLS } from "@/config/urls";
import { useFetchData, useUnsecureFetchDataNoCache } from "./useFetchData";
import { ILeaderboardReturn, ILeaderboardMeReturn } from "@/types/leaderboard";

export interface UseLeaderboardParams {
    exam_type: string;
    type?: string;
    user_id?: string;
    page?: number;
    limit?: number;
}

const useLeaderboard = () => {
    const useGetLeaderboard = (
        params: UseLeaderboardParams,
        options?: {
            name?: string[];
            enable?: boolean;
            pagination?: boolean;
        }
    ) => {
        const cleanParams: Record<string, unknown> = {};
        if (params) {
            Object.entries(params).forEach(([key, val]) => {
                if (val !== undefined && val !== null && val !== "") {
                    cleanParams[key] = val;
                }
            });
        }

        return useUnsecureFetchDataNoCache<ILeaderboardReturn>({
            endpoint: URLS.LEADERBOARD,
            name: options?.name ?? [URLS.LEADERBOARD],
            params: cleanParams,
            pagination: options?.pagination ?? false,
            enable: options?.enable ?? Boolean(params?.exam_type),
        });
    };

    const useGetMyLeaderboardRank = (
        params: {
            exam_type: string;
            type?: string;
        },
        options?: {
            name?: string[];
            enable?: boolean;
        }
    ) => {
        const cleanParams: Record<string, unknown> = {};
        if (params) {
            Object.entries(params).forEach(([key, val]) => {
                if (val !== undefined && val !== null && val !== "") {
                    cleanParams[key] = val;
                }
            });
        }

        return useFetchData<ILeaderboardMeReturn>({
            endpoint: URLS.LEADERBOARD_ME,
            name: options?.name ?? [URLS.LEADERBOARD_ME],
            params: cleanParams,
            enable: options?.enable ?? Boolean(params?.exam_type),
        });
    };

    return {
        useGetLeaderboard,
        useGetMyLeaderboardRank,
    };
};

export default useLeaderboard;

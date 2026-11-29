"use client";

import { URLS } from "@/config/urls";
import { useFetchData, useUnsecureFetchDataNoCache } from "./useFetchData";
import { IMyBadgesReturn, IAllBadgesReturn } from "@/types/badges";

const useBadges = () => {
    const useGetMyBadges = (options?: {
        name?: string[];
        enable?: boolean;
    }) => {
        return useFetchData<IMyBadgesReturn>({
            endpoint: URLS.BADGES_ME,
            name: options?.name ?? ["badges_me"],
            enable: options?.enable ?? true,
        });
    };

    const useGetAllBadges = (options?: {
        name?: string[];
        enable?: boolean;
    }) => {
        return useUnsecureFetchDataNoCache<IAllBadgesReturn>({
            endpoint: URLS.BADGES,
            name: options?.name ?? ["badges_all"],
            enable: options?.enable ?? true,
        });
    };

    return {
        useGetMyBadges,
        useGetAllBadges,
    };
};

export default useBadges;

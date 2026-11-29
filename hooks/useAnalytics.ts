"use client";

import { URLS } from "@/config/urls";
import { useUnsecureFetchDataNoCache } from "./useFetchData";
import { IGlobalExamPerformanceReturn } from "@/types/analytics";

export interface UseGlobalPerformanceParams {
    exam_type?: string;
    type?: "practice" | "mock" | string;
    subject?: string;
}

const useAnalytics = () => {
    const useGetGlobalPerformance = (
        params?: UseGlobalPerformanceParams,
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

        return useUnsecureFetchDataNoCache<IGlobalExamPerformanceReturn>({
            endpoint: URLS.ANALYTICS_PERFORMANCE_GLOBAL,
            name: options?.name ?? ["analytics_performance_global", JSON.stringify(cleanParams)],
            params: cleanParams,
            enable: options?.enable ?? true,
        });
    };

    return {
        useGetGlobalPerformance,
    };
};

export default useAnalytics;

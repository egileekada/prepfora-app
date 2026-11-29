"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ApiErrorResponse } from "@/config/getErrorMessage";
import { handleApiError } from "@/config/handleApiError";
import httpService from "@/config/httpService";
import { URLS } from "@/config/urls";
import { useFetchDataNoCache } from "./useFetchData";
import {
    INotificationsListReturn,
    INotificationSingleReturn,
} from "@/types/notification";

export interface UseNotificationsParams {
    page?: number;
    limit?: number;
}

const useNotifications = () => {
    const queryClient = useQueryClient();

    const useGetNotifications = (
        params?: UseNotificationsParams,
        options?: {
            name?: string[];
            enable?: boolean;
        }
    ) => {
        const cleanParams: Record<string, unknown> = {
            page: params?.page ?? 1,
            limit: params?.limit ?? 20,
        };

        return useFetchDataNoCache<INotificationsListReturn>({
            endpoint: URLS.NOTIFICATIONS,
            name: options?.name ?? ["notifications", String(cleanParams.page), String(cleanParams.limit)],
            params: cleanParams,
            enable: options?.enable ?? true,
        });
    };

    const markAsRead = useMutation({
        mutationFn: async (notificationId: string) => {
            const response = await httpService.patch<INotificationSingleReturn>(
                `${URLS.NOTIFICATIONS}/${notificationId}/read`
            );
            return response.data;
        },
        onError: (error: AxiosError<ApiErrorResponse>) => handleApiError(error),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
    });

    return {
        useGetNotifications,
        markAsRead,
    };
};

export default useNotifications;

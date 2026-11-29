"use client";

import React, { useEffect, useState } from "react";
import { NotificationBing, TickCircle } from "iconsax-reactjs";
import { INotification } from "@/types/notification";

interface NotificationsModalProps {
    isOpen: boolean;
    onClose: () => void;
    notifications: INotification[];
    isLoading: boolean;
    isFetching?: boolean;
    onMarkAsRead: (notificationId: string) => void;
    markingId?: string | null;
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const formatRelativeTime = (dateString?: string | null): string => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    const diffMs = Date.now() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

export default function NotificationsModal({
    isOpen,
    onClose,
    notifications,
    isLoading,
    isFetching = false,
    onMarkAsRead,
    markingId = null,
    page,
    totalPages,
    onPageChange,
}: NotificationsModalProps) {
    const [activeFilter, setActiveFilter] = useState<"all" | "unread">("all");

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const unreadCount = notifications.filter((n) => !n.is_read).length;
    const filteredNotifications =
        activeFilter === "unread"
            ? notifications.filter((n) => !n.is_read)
            : notifications;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 animate-fadeIn"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="notifications-modal-title"
        >
            <div
                className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden flex flex-col max-h-[82vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center shrink-0">
                            <NotificationBing size={20} variant="Bold" />
                        </div>
                        <div className="flex items-center gap-2">
                            <h2
                                id="notifications-modal-title"
                                className="text-base sm:text-lg font-bold text-neutral-900"
                            >
                                Notifications
                            </h2>
                            {unreadCount > 0 && (
                                <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-primary-50 text-primary-500">
                                    {unreadCount} unread
                                </span>
                            )}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close notifications"
                        className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Filter Tabs */}
                <div className="px-6 pt-3 pb-2 flex items-center justify-between border-b border-neutral-100/80">
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setActiveFilter("all")}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                activeFilter === "all"
                                    ? "bg-primary-300 text-white"
                                    : "text-neutral-600 hover:bg-neutral-100"
                            }`}
                        >
                            All ({notifications.length})
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveFilter("unread")}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                activeFilter === "unread"
                                    ? "bg-primary-300 text-white"
                                    : "text-neutral-600 hover:bg-neutral-100"
                            }`}
                        >
                            Unread ({unreadCount})
                        </button>
                    </div>

                    {isFetching && !isLoading && (
                        <span className="text-[11px] text-neutral-400 font-medium">
                            Refreshing...
                        </span>
                    )}
                </div>

                {/* Body / Notifications List */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 flex flex-col gap-2.5">
                    {isLoading ? (
                        <div className="flex flex-col gap-3 animate-pulse">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 flex flex-col gap-2"
                                >
                                    <div className="h-4 w-44 bg-neutral-200 rounded" />
                                    <div className="h-3 w-full bg-neutral-200 rounded" />
                                    <div className="h-3 w-2/3 bg-neutral-200 rounded" />
                                </div>
                            ))}
                        </div>
                    ) : filteredNotifications.length === 0 ? (
                        <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
                            <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-400 flex items-center justify-center mb-1">
                                <NotificationBing size={24} />
                            </div>
                            <p className="text-sm font-bold text-neutral-800">
                                {activeFilter === "unread"
                                    ? "You're all caught up!"
                                    : "No notifications yet"}
                            </p>
                            <p className="text-xs text-neutral-400 max-w-xs">
                                {activeFilter === "unread"
                                    ? "All your notifications have been marked as read."
                                    : "Updates about your exams, badges, and rankings will appear here."}
                            </p>
                        </div>
                    ) : (
                        filteredNotifications.map((notification) => {
                            const isMarking = markingId === notification.id;
                            return (
                                <div
                                    key={notification.id}
                                    onClick={() => {
                                        if (!notification.is_read && !isMarking) {
                                            onMarkAsRead(notification.id);
                                        }
                                    }}
                                    className={`p-4 rounded-2xl border transition-all flex flex-col gap-1.5 ${
                                        notification.is_read
                                            ? "bg-white border-neutral-100 hover:border-neutral-200"
                                            : "bg-[#F4F8FF] border-[#DCE6F8] hover:border-primary-300 cursor-pointer"
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-2 min-w-0">
                                            {!notification.is_read && (
                                                <span className="w-2 h-2 rounded-full bg-primary-300 shrink-0" />
                                            )}
                                            <h3
                                                className={`text-sm leading-snug truncate ${
                                                    notification.is_read
                                                        ? "font-semibold text-neutral-700"
                                                        : "font-bold text-neutral-900"
                                                }`}
                                            >
                                                {notification.title}
                                            </h3>
                                        </div>
                                        <span className="text-[11px] text-neutral-400 shrink-0 whitespace-nowrap">
                                            {formatRelativeTime(notification.created_at)}
                                        </span>
                                    </div>

                                    <p className="text-xs text-neutral-600 leading-relaxed pl-0">
                                        {notification.body}
                                    </p>

                                    <div className="flex items-center justify-end pt-1">
                                        {notification.is_read ? (
                                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400">
                                                <TickCircle size={13} variant="Bold" className="text-[#10B981]" />
                                                Read
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled={isMarking}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onMarkAsRead(notification.id);
                                                }}
                                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary-300 hover:text-primary-500 transition-colors cursor-pointer disabled:opacity-50"
                                            >
                                                <TickCircle size={13} />
                                                {isMarking ? "Marking..." : "Mark as read"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Pagination Footer */}
                {totalPages > 1 && (
                    <div className="px-6 py-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                        <button
                            type="button"
                            disabled={page <= 1 || isFetching}
                            onClick={() => onPageChange(page - 1)}
                            className="px-3 py-1.5 rounded-xl border border-neutral-200 font-semibold text-neutral-700 hover:bg-neutral-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        <span className="text-neutral-500 font-medium">
                            Page {page} of {totalPages}
                        </span>
                        <button
                            type="button"
                            disabled={page >= totalPages || isFetching}
                            onClick={() => onPageChange(page + 1)}
                            className="px-3 py-1.5 rounded-xl border border-neutral-200 font-semibold text-neutral-700 hover:bg-neutral-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

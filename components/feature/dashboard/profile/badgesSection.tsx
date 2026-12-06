"use client";

import React from "react";
import { ProfileBadgeItem } from "./profileTypes";

interface BadgesSectionProps {
    badges: ProfileBadgeItem[];
    isLoading?: boolean;
}

const formatEarnedDate = (dateString?: string | null): string | null => {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return null;
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

export default function BadgesSection({ badges, isLoading = false }: BadgesSectionProps) {
    const renderBadgeIcon = (badge: ProfileBadgeItem) => {
        if (badge.image && (badge.image.startsWith("http") || badge.image.startsWith("/"))) {
            return (
                <div className="w-12 h-12 rounded-full overflow-hidden border border-amber-200 bg-amber-50 flex items-center justify-center shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={badge.image}
                        alt={badge.name}
                        className="w-full h-full object-cover"
                    />
                </div>
            );
        }

        if (badge.type === "faded" || badge.isEarned === false) {
            return (
                <div className="w-12 h-12 flex items-center justify-center">
                    <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
                        {/* Soft pink scalloped badge */}
                        <path
                            d="M24 3L28.5 7.5L34.5 6L36.5 12L42.5 14L41.5 20.5L46 24L41.5 27.5L42.5 34L36.5 36L34.5 42L28.5 40.5L24 45L19.5 40.5L13.5 42L11.5 36L5.5 34L6.5 27.5L2 24L6.5 20.5L5.5 14L11.5 12L13.5 6L19.5 7.5L24 3Z"
                            fill="#FCE7F3"
                        />
                        {/* Percentage Sign */}
                        <text
                            x="24"
                            y="29"
                            textAnchor="middle"
                            fill="#F472B6"
                            fontSize="16"
                            fontWeight="bold"
                            fontFamily="sans-serif"
                        >
                            %
                        </text>
                    </svg>
                </div>
            );
        }

        // Default: Red % rosette badge
        return (
            <div className="w-12 h-12 flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
                    {/* Red scalloped rosette badge */}
                    <path
                        d="M24 3L28.5 7.5L34.5 6L36.5 12L42.5 14L41.5 20.5L46 24L41.5 27.5L42.5 34L36.5 36L34.5 42L28.5 40.5L24 45L19.5 40.5L13.5 42L11.5 36L5.5 34L6.5 27.5L2 24L6.5 20.5L5.5 14L11.5 12L13.5 6L19.5 7.5L24 3Z"
                        fill="#EF4444"
                    />
                    {/* Star / Checkmark */}
                    <path
                        d="M24 14L26.9 20L33.5 20.9L28.7 25.5L29.9 32L24 28.9L18.1 32L19.3 25.5L14.5 20.9L21.1 20L24 14Z"
                        fill="#FFFFFF"
                    />
                </svg>
            </div>
        );
    };

    return (
        <section className="w-full flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-neutral-900">Badges</h3>
                {!isLoading && badges.length > 0 && (
                    <span className="text-xs font-semibold text-neutral-500">
                        {badges.length} earned
                    </span>
                )}
            </div>

            {isLoading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-pulse">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="bg-white border border-[#E2EAF4] rounded-2xl p-5 h-36 flex flex-col items-center justify-center gap-3"
                        >
                            <div className="w-12 h-12 rounded-full bg-neutral-100" />
                            <div className="h-3 w-20 bg-neutral-100 rounded" />
                        </div>
                    ))}
                </div>
            ) : badges.length === 0 ? (
                <div className="bg-white border border-[#E2EAF4] rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-1.5 shadow-2xs">
                    <p className="text-sm font-bold text-neutral-800">
                        No badges earned yet
                    </p>
                    <p className="text-xs text-neutral-400 max-w-xs">
                        Complete practice sessions and mock exams to unlock your first badge.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {badges.map((badge) => {
                        const earnedDate = formatEarnedDate(badge.earnedAt);
                        return (
                            <div
                                key={badge.id}
                                title={badge.description || badge.name}
                                className="bg-white border border-[#E2EAF4] rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-xs transition-shadow"
                            >
                                {renderBadgeIcon(badge)}
                                <span className="text-xs font-bold text-neutral-800 mt-3 line-clamp-2">
                                    {badge.name}
                                </span>
                                {badge.description && (
                                    <span className="text-[11px] text-neutral-500 mt-1 line-clamp-2 leading-snug">
                                        {badge.description}
                                    </span>
                                )}
                                {earnedDate && (
                                    <span className="text-[10px] text-neutral-400 font-medium mt-1.5">
                                        {earnedDate}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

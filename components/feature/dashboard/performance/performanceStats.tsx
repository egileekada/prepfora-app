"use client";

import React from "react";
import { MOCK_PERFORMANCE_STATS, PerformanceStat } from "./performanceTypes";
import { IUserBadgeDetailResponse } from "@/types/badges";

interface PerformanceStatsProps {
    stats?: PerformanceStat[];
    rank?: number | null;
    totalStudents?: number | null;
    prepPoints?: number | null;
    streak?: number | null;
    badges?: IUserBadgeDetailResponse[] | null;
}

export default function PerformanceStats({
    stats: propStats,
    rank,
    totalStudents,
    prepPoints,
    streak,
    badges,
}: PerformanceStatsProps) {
    const stats = React.useMemo(() => {
        const base = propStats || MOCK_PERFORMANCE_STATS;
        return base.map((item) => {
            if (item.iconType === "rank" && rank !== undefined) {
                const total = totalStudents || 30000;
                return {
                    ...item,
                    value: rank && rank > 0 ? `#${rank}` : "Unranked",
                    subUnit: `/${total.toLocaleString()} Students`,
                    footerText: rank && rank > 0 ? (rank <= 10 ? "Top 10 PrepChamp!" : "Keep practicing to climb!") : "Take an exam to earn rank",
                };
            }
            if (item.iconType === "points" && prepPoints !== undefined && prepPoints !== null) {
                return {
                    ...item,
                    value: prepPoints.toLocaleString(),
                    subUnit: "points",
                };
            }
            if (item.iconType === "streak" && streak !== undefined && streak !== null) {
                return {
                    ...item,
                    value: String(streak),
                };
            }
            if (item.iconType === "badges" && badges !== undefined) {
                const count = badges?.length ?? 0;
                let footer = "Take exams to earn badges";
                if (count > 0 && badges && badges[0]) {
                    const latest = badges[0];
                    footer = latest.badge?.title ? `Latest: ${latest.badge.title}` : `${count} badge${count > 1 ? "s" : ""} unlocked`;
                }
                return {
                    ...item,
                    value: String(count),
                    subUnit: count === 1 ? "badge" : "badges",
                    footerText: footer,
                };
            }
            return item;
        });
    }, [propStats, rank, totalStudents, prepPoints, streak, badges]);
    const renderIcon = (type: PerformanceStat["iconType"]) => {
        if (type === "rank") {
            return (
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                        <path d="M12 2L9 16L18 20L27 16L24 2H12Z" fill="#F59E0B" />
                        <path d="M12 2L18 20L24 2H12Z" fill="#D97706" />
                        <circle cx="18" cy="24" r="9" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
                        <circle cx="18" cy="24" r="6" fill="#F59E0B" />
                        <path d="M18 20l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" fill="#FEF3C7" />
                    </svg>
                </div>
            );
        }

        if (type === "streak") {
            return (
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path
                            d="M16 3C16 3 20 8 20 12C20 14.5 18.5 16 17 17C19 17.5 22 19 22 23C22 27 18.5 29 16 29C11 29 9 25 9 20C9 14 14 8 14 8C14 8 13 12 14 14C15 11 16 3 16 3Z"
                            fill="#F97316"
                        />
                        <path
                            d="M16 15C16 15 18 18 18 20C18 21.5 17 22.5 16 22.5C15 22.5 14 21.5 14 20C14 18 16 15 16 15Z"
                            fill="#FDE047"
                        />
                    </svg>
                </div>
            );
        }

        if (type === "points") {
            return (
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                        <ellipse cx="18" cy="26" rx="11" ry="5" fill="#C98A0C" />
                        <ellipse cx="18" cy="24.5" rx="11" ry="5" fill="#EAB308" />
                        <ellipse cx="18" cy="18" rx="11" ry="5" fill="#C98A0C" />
                        <ellipse cx="18" cy="16.5" rx="11" ry="5" fill="#FACC15" />
                        <ellipse cx="18" cy="10" rx="11" ry="5" fill="#C98A0C" />
                        <ellipse cx="18" cy="8.5" rx="11" ry="5" fill="#FDE047" />
                    </svg>
                </div>
            );
        }

        if (type === "badges") {
            if (badges && badges.length > 0) {
                const colors = [
                    { bg: "bg-[#EF4444]", border: "border-red-300", text: "text-white" },
                    { bg: "bg-[#F59E0B]", border: "border-amber-300", text: "text-white" },
                    { bg: "bg-[#10B981]", border: "border-emerald-300", text: "text-white" },
                    { bg: "bg-[#6366F1]", border: "border-indigo-300", text: "text-white" },
                    { bg: "bg-[#EA580C]", border: "border-orange-400", text: "text-white" },
                ];
                return (
                    <div className="flex items-center gap-2">
                        {badges.slice(0, 3).map((item, idx) => {
                            const badge = item.badge;
                            if (badge.image && (badge.image.startsWith("http") || badge.image.startsWith("/"))) {
                                return (
                                    <div
                                        key={badge.id || idx}
                                        title={`${badge.title}${badge.description ? `: ${badge.description}` : ""}`}
                                        className="w-8 h-8 rounded-full overflow-hidden border border-amber-300 shadow-xs flex items-center justify-center bg-amber-50"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={badge.image}
                                            alt={badge.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                );
                            }
                            const color = colors[idx % colors.length];
                            const initials = badge.title
                                ? badge.title
                                      .split(" ")
                                      .map((w) => w[0])
                                      .slice(0, 2)
                                      .join("")
                                      .toUpperCase()
                                : "★";
                            return (
                                <div
                                    key={badge.id || idx}
                                    title={`${badge.title}${badge.description ? `: ${badge.description}` : ""}`}
                                    className={`w-8 h-8 rounded-full ${color.bg} ${color.text} ${color.border} font-extrabold text-[10px] flex items-center justify-center shadow-xs border cursor-pointer hover:scale-105 transition-transform`}
                                >
                                    {initials}
                                </div>
                            );
                        })}
                    </div>
                );
            }

            if (badges && badges.length === 0) {
                return (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full border-2 border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                        </div>
                    </div>
                );
            }

            return (
                <div className="flex items-center gap-2">
                    {/* Badge 1: Red % badge */}
                    <div className="w-8 h-8 rounded-full bg-[#EF4444] text-white font-extrabold text-xs flex items-center justify-center shadow-xs border border-red-300">
                        %
                    </div>
                    {/* Badge 2: Gold medal */}
                    <div className="w-8 h-8 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shadow-xs border border-amber-300">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="8" fill="#FDE047" />
                            <path d="M12 7l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" fill="#D97706" />
                        </svg>
                    </div>
                    {/* Badge 3: NEW starburst badge */}
                    <div className="w-8 h-8 rounded-full bg-[#EA580C] text-white font-extrabold text-[9px] flex items-center justify-center shadow-xs border border-orange-400">
                        NEW
                    </div>
                </div>
            );
        }

        return null;
    };

    return (
        <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="bg-white border border-[#E2EAF4] rounded-2xl p-5 flex flex-col justify-between shadow-xs min-h-[145px]"
                >
                    <span className="font-bold text-sm text-neutral-800">
                        {stat.title}
                    </span>

                    <div className="flex items-center gap-3 my-2">
                        {renderIcon(stat.iconType)}

                        {stat.value && (
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-none">
                                    {stat.value}
                                </span>
                                {stat.subUnit && (
                                    <span className="text-xs font-semibold text-neutral-400">
                                        {stat.subUnit}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    <span className="text-xs text-neutral-500 font-medium">
                        {stat.footerText}
                    </span>
                </div>
            ))}
        </section>
    );
}

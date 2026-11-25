"use client";

import React, { useState } from "react";
import { MOCK_LEADERBOARD_USERS, LeaderboardUser } from "./performanceTypes";

interface LeaderboardSectionProps {
    users?: LeaderboardUser[];
    currentUser?: LeaderboardUser | null;
    isLoading?: boolean;
    isFetching?: boolean;
    selectedExam?: string;
    onExamChange?: (exam: string) => void;
    selectedType?: string;
    onTypeChange?: (type: string) => void;
}

const EXAM_TABS = [
    { id: "jamb", label: "JAMB" },
    { id: "waec", label: "WAEC" },
    { id: "neco", label: "NECO" },
    { id: "post-utme", label: "Post-UTME" },
];

const TYPE_FILTERS = [
    { id: "", label: "All Modes" },
    { id: "practice", label: "Practice" },
    { id: "mock", label: "Mock" },
];

function UserAvatar({
    name,
    avatarUrl,
    sizeClasses = "w-10 h-10",
}: {
    name: string;
    avatarUrl?: string | null;
    sizeClasses?: string;
}) {
    const [imgError, setImgError] = useState(false);
    const hasImage = avatarUrl && avatarUrl.trim().length > 0 && !imgError;

    const initials = name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p.charAt(0).toUpperCase())
        .join("") || name.charAt(0).toUpperCase() || "U";

    return (
        <div
            className={`${sizeClasses} rounded-full overflow-hidden bg-neutral-200 relative flex items-center justify-center flex-shrink-0 shadow-2xs`}
        >
            {hasImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={avatarUrl!}
                    alt={name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center text-white font-bold text-xs select-none">
                    {initials}
                </div>
            )}
        </div>
    );
}

export default function LeaderboardSection({
    users = MOCK_LEADERBOARD_USERS,
    currentUser,
    isLoading = false,
    isFetching = false,
    selectedExam = "jamb",
    onExamChange,
    selectedType = "",
    onTypeChange,
}: LeaderboardSectionProps) {
    const rank1 = users.find((u) => u.rank === 1);
    const rank2 = users.find((u) => u.rank === 2);
    const rank3 = users.find((u) => u.rank === 3);

    const remainingUsers = users.filter((u) => u.rank >= 4 && u.rank <= 10);
    const isUserInTop10 = currentUser && users.some((u) => u.rank === currentUser.rank);

    return (
        <div className="w-full flex flex-col items-center pt-8 pb-14">
            {/* Header: Title & Filters */}
            <div className="flex flex-col items-center gap-3 mb-8 w-full">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 text-center tracking-tight">
                        Leaderboard – Top 10 PrepChamps
                    </h2>
                    {isFetching && (
                        <span className="text-xs text-primary-400 font-medium animate-pulse hidden sm:inline-block">
                            Syncing...
                        </span>
                    )}
                </div>

                {/* Exam Tabs & Mode Switchers */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    {onExamChange && (
                        <div className="flex items-center bg-white border border-[#E2EAF4] rounded-2xl p-1 shadow-2xs">
                            {EXAM_TABS.map((tab) => {
                                const isActive =
                                    selectedExam.toLowerCase() === tab.id.toLowerCase() ||
                                    (tab.id === "jamb" && selectedExam.toLowerCase() === "utme");
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => onExamChange(tab.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                            isActive
                                                ? "bg-primary-300 text-white shadow-2xs"
                                                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {onTypeChange && (
                        <div className="flex items-center bg-white border border-[#E2EAF4] rounded-2xl p-1 shadow-2xs">
                            {TYPE_FILTERS.map((typeFilter) => {
                                const isActive = selectedType === typeFilter.id;
                                return (
                                    <button
                                        key={typeFilter.id}
                                        type="button"
                                        onClick={() => onTypeChange(typeFilter.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                            isActive
                                                ? "bg-neutral-800 text-white shadow-2xs"
                                                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                                        }`}
                                    >
                                        {typeFilter.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Loading Skeleton */}
            {isLoading ? (
                <div className="w-full flex flex-col items-center gap-8 animate-pulse py-8">
                    <div className="flex items-end justify-center gap-4">
                        <div className="w-24 h-36 bg-neutral-200 rounded-t-2xl" />
                        <div className="w-28 h-52 bg-neutral-300 rounded-t-2xl" />
                        <div className="w-24 h-28 bg-neutral-200 rounded-t-2xl" />
                    </div>
                    <div className="w-full max-w-[560px] flex flex-col gap-3">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-14 bg-neutral-150 rounded-2xl" />
                        ))}
                    </div>
                </div>
            ) : users.length === 0 ? (
                /* Empty State */
                <div className="w-full max-w-md py-12 px-6 bg-white border border-[#E2EAF4] rounded-3xl flex flex-col items-center text-center gap-3 shadow-xs">
                    <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="7" />
                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                        </svg>
                    </div>
                    <span className="font-bold text-base text-neutral-800">
                        No PrepChamps on this leaderboard yet
                    </span>
                    <p className="text-xs text-neutral-500 leading-relaxed max-w-xs">
                        Complete an examination in this category to earn PrepPoints and claim the #1 spot on the podium!
                    </p>
                </div>
            ) : (
                <>
                    {/* Podium (Top 3) */}
                    <div className="w-full flex items-end justify-center gap-3 sm:gap-4 md:gap-5 px-4">
                        {/* Rank 2 (Left) */}
                        {rank2 ? (
                            <div className="flex flex-col items-center">
                                <div className="flex flex-col items-center mb-2">
                                    <div className="border-2 border-white rounded-full shadow-xs">
                                        <UserAvatar
                                            name={rank2.name}
                                            avatarUrl={rank2.avatarUrl}
                                            sizeClasses="w-11 h-11 sm:w-12 sm:h-12"
                                        />
                                    </div>
                                    <span className="text-xs font-semibold text-neutral-700 mt-1 line-clamp-1 max-w-[90px] text-center">
                                        {rank2.name}
                                    </span>
                                    <span className="text-xs font-bold text-neutral-900">
                                        {rank2.points.toLocaleString()} PP
                                    </span>
                                </div>
                                <div className="w-20 sm:w-24 md:w-28 h-36 sm:h-40 bg-[#E8C082] rounded-t-2xl flex items-start justify-center pt-3 shadow-xs">
                                    <span className="text-2xl sm:text-3xl font-black text-[#5C3F0C]">
                                        2
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="w-20 sm:w-24 md:w-28 h-36 sm:h-40 bg-neutral-100 rounded-t-2xl opacity-40" />
                        )}

                        {/* Rank 1 (Center) */}
                        {rank1 ? (
                            <div className="flex flex-col items-center">
                                <div className="flex flex-col items-center mb-2">
                                    <div className="border-4 border-white rounded-full shadow-md">
                                        <UserAvatar
                                            name={rank1.name}
                                            avatarUrl={rank1.avatarUrl}
                                            sizeClasses="w-16 h-16 sm:w-20 sm:h-20"
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-neutral-900 mt-1 line-clamp-1 max-w-[120px] text-center">
                                        {rank1.name}
                                    </span>
                                    <span className="text-xs sm:text-sm font-extrabold text-neutral-900">
                                        {rank1.points.toLocaleString()} PP
                                    </span>
                                </div>
                                <div className="w-24 sm:w-28 md:w-32 h-52 sm:h-60 bg-[#E59306] rounded-t-2xl flex items-start justify-center pt-3 shadow-xs">
                                    <span className="text-3xl sm:text-4xl font-black text-neutral-900">
                                        1
                                    </span>
                                </div>
                            </div>
                        ) : null}

                        {/* Rank 3 (Right) */}
                        {rank3 ? (
                            <div className="flex flex-col items-center">
                                <div className="flex flex-col items-center mb-2">
                                    <div className="border-2 border-white rounded-full shadow-xs">
                                        <UserAvatar
                                            name={rank3.name}
                                            avatarUrl={rank3.avatarUrl}
                                            sizeClasses="w-11 h-11 sm:w-12 sm:h-12"
                                        />
                                    </div>
                                    <span className="text-xs font-semibold text-neutral-700 mt-1 line-clamp-1 max-w-[90px] text-center">
                                        {rank3.name}
                                    </span>
                                    <span className="text-xs font-bold text-neutral-900">
                                        {rank3.points.toLocaleString()} PP
                                    </span>
                                </div>
                                <div className="w-20 sm:w-24 md:w-28 h-28 sm:h-32 bg-[#F5D49D] rounded-t-2xl flex items-start justify-center pt-3 shadow-xs">
                                    <span className="text-2xl sm:text-3xl font-black text-[#664614]">
                                        3
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="w-20 sm:w-24 md:w-28 h-28 sm:h-32 bg-neutral-100 rounded-t-2xl opacity-40" />
                        )}
                    </div>

                    {/* Ranks 4 - 10 List */}
                    {remainingUsers.length > 0 && (
                        <div className="w-full max-w-[560px] flex flex-col gap-3 mt-10 px-4">
                            {remainingUsers.map((user) => {
                                const isCurrentUser =
                                    user.isCurrentUser ||
                                    (currentUser && currentUser.rank === user.rank);
                                return (
                                    <div
                                        key={user.rank}
                                        className={`w-full bg-white border rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-2xs hover:shadow-xs transition-shadow ${
                                            isCurrentUser
                                                ? "border-primary-300 bg-primary-50/40 ring-1 ring-primary-300"
                                                : "border-[#E2EAF4]"
                                        }`}
                                    >
                                        {/* Left: Rank Badge + Avatar + Name */}
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span className="text-xs font-bold text-neutral-400 w-5 text-center flex-shrink-0">
                                                #{user.rank}
                                            </span>
                                            <UserAvatar
                                                name={user.name}
                                                avatarUrl={user.avatarUrl}
                                                sizeClasses="w-9 h-9 sm:w-10 sm:h-10"
                                            />
                                            <div className="flex flex-col min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-semibold text-neutral-800 truncate">
                                                        {user.name}
                                                    </span>
                                                    {isCurrentUser && (
                                                        <span className="px-1.5 py-0.5 rounded-md bg-primary-100 text-primary-400 text-[10px] font-bold">
                                                            You
                                                        </span>
                                                    )}
                                                </div>
                                                {(user.university || user.state) && (
                                                    <span className="text-[11px] text-neutral-400 truncate">
                                                        {[user.university, user.state].filter(Boolean).join(" • ")}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Right: Points */}
                                        <span className="text-sm font-bold text-neutral-900 whitespace-nowrap pl-2">
                                            {user.points.toLocaleString()} PP
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Current User Rank Card if outside top 10 */}
                    {currentUser && !isUserInTop10 && (
                        <div className="w-full max-w-[560px] mt-4 px-4">
                            <div className="w-full bg-gradient-to-r from-primary-50 via-white to-blue-50 border-2 border-primary-200 rounded-2xl px-5 py-4 flex items-center justify-between shadow-sm">
                                <div className="flex items-center gap-3 min-w-0">
                                    <span className="px-2 py-1 rounded-lg bg-primary-300 text-white font-extrabold text-xs">
                                        #{currentUser.rank}
                                    </span>
                                    <UserAvatar
                                        name={currentUser.name}
                                        avatarUrl={currentUser.avatarUrl}
                                        sizeClasses="w-10 h-10"
                                    />
                                    <div className="flex flex-col min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-neutral-900 truncate">
                                                {currentUser.name}
                                            </span>
                                            <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-400 text-xs font-bold">
                                                You
                                            </span>
                                        </div>
                                        <span className="text-xs text-neutral-500">
                                            {currentUser.university || "Keep practicing to climb!"}
                                        </span>
                                    </div>
                                </div>
                                <span className="text-sm font-extrabold text-primary-400 whitespace-nowrap pl-2">
                                    {currentUser.points.toLocaleString()} PP
                                </span>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

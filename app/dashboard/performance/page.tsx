

"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
    PerformanceStats,
    PerformanceInsight,
    SubjectPerformanceCard,
    LeaderboardSection,
    LeaderboardUser,
} from "@/components/feature";
import useLeaderboard from "@/hooks/useLeaderboard";
import useUser from "@/hooks/useUser";
import useAnalytics from "@/hooks/useAnalytics";
import useBadges from "@/hooks/useBadges";
import { useDashboardExam } from "@/components/feature/dashboard/dashboardContext";

export default function PerformancePage() {
    const { selectedExam: navbarExam } = useDashboardExam();
    const [activeExam, setActiveExam] = useState<string>("jamb");
    const [selectedType, setSelectedType] = useState<string>("");

    // Sync initial exam filter from dashboard navbar
    useEffect(() => {
        if (navbarExam) {
            const clean = navbarExam.toLowerCase();
            setActiveExam(clean === "utme" ? "jamb" : clean);
        }
    }, [navbarExam]);

    const { useGetProfile } = useUser();
    const { data: userProfile } = useGetProfile();
    const userId =
        userProfile?.data?.id ||
        (typeof window !== "undefined" ? localStorage.getItem("prepforauserid") : null) ||
        undefined;

    const { useGetLeaderboard, useGetMyLeaderboardRank } = useLeaderboard();
    const { useGetGlobalPerformance } = useAnalytics();
    const { useGetMyBadges, useGetAllBadges } = useBadges();

    // 1. Fetch Global Exam Performance (GET /analytics/performance/global)
    const {
        data: globalPerformanceResponse,
        isLoading: isGlobalPerformanceLoading,
    } = useGetGlobalPerformance({
        type: selectedType ? (selectedType as "practice" | "mock") : undefined,
    });

    // 2. Fetch User's Badges (GET /badges/me) and all system badges (GET /badges)
    const { data: myBadgesResponse } = useGetMyBadges({
        enable: Boolean(userId),
    });
    const { data: allBadgesResponse } = useGetAllBadges();

    const userBadges = myBadgesResponse?.data || null;
    const allBadges = allBadgesResponse?.data || null;
    const globalPerformanceData = globalPerformanceResponse?.data || null;

    // 3. Fetch Leaderboard (Top PrepChamps) for activeExam
    const {
        data: leaderboardResponse,
        isLoading: isLeaderboardLoading,
        isFetching: isLeaderboardFetching,
    } = useGetLeaderboard(
        {
            exam_type: activeExam,
            type: selectedType || undefined,
            user_id: userId,
            page: 1,
            limit: 10,
        },
        {
            name: ["leaderboard", activeExam, selectedType, userId || ""],
            enable: Boolean(activeExam),
        }
    );

    // 4. Fetch authenticated user's leaderboard rank (GET /leaderboard/me)
    const { data: myRankResponse } = useGetMyLeaderboardRank(
        {
            exam_type: activeExam,
            type: selectedType || undefined,
        },
        {
            name: ["leaderboard_me", activeExam, selectedType],
            enable: Boolean(activeExam),
        }
    );

    // Format Top 10 Leaderboard users
    const leaderboardUsers: LeaderboardUser[] = useMemo(() => {
        const entries = leaderboardResponse?.data?.entries;
        if (Array.isArray(entries) && entries.length > 0) {
            return entries.map((entry) => {
                const fullName =
                    [entry.first_name, entry.last_name].filter(Boolean).join(" ") ||
                    "PrepChamp";
                return {
                    rank: entry.rank,
                    name: fullName,
                    points: entry.prep_points ?? 0,
                    avatarUrl: entry.profile_picture || undefined,
                    university: entry.university,
                    state: entry.state,
                    isCurrentUser: Boolean(userId && entry.user_id === userId),
                    bestScore: entry.best_score,
                    averageScore: entry.average_score,
                    totalExams: entry.total_exams,
                };
            });
        }
        return [];
    }, [leaderboardResponse, userId]);

    // Current user's ranking details
    const currentUserData: LeaderboardUser | null = useMemo(() => {
        const rawCurrentUser =
            leaderboardResponse?.data?.current_user || myRankResponse?.data;
        if (!rawCurrentUser) return null;

        const fullName =
            [rawCurrentUser.first_name, rawCurrentUser.last_name]
                .filter(Boolean)
                .join(" ") ||
            [userProfile?.data?.first_name, userProfile?.data?.last_name]
                .filter(Boolean)
                .join(" ") ||
            "You";

        return {
            rank: rawCurrentUser.rank,
            name: fullName,
            points: rawCurrentUser.prep_points ?? userProfile?.data?.prep_points ?? 0,
            avatarUrl:
                rawCurrentUser.profile_picture ||
                userProfile?.data?.profile_picture ||
                undefined,
            university: rawCurrentUser.university || userProfile?.data?.university,
            state: rawCurrentUser.state || userProfile?.data?.state,
            isCurrentUser: true,
            bestScore: rawCurrentUser.best_score,
            averageScore: rawCurrentUser.average_score,
            totalExams: rawCurrentUser.total_exams,
        };
    }, [leaderboardResponse, myRankResponse, userProfile]);

    const totalStudents = leaderboardResponse?.pagination?.total || 30000;
    const userRank = currentUserData?.rank ?? myRankResponse?.data?.rank ?? null;
    const userPoints =
        currentUserData?.points ??
        myRankResponse?.data?.prep_points ??
        userProfile?.data?.prep_points ??
        null;

    return (
        <div className="w-full flex flex-col gap-6 max-w-[1400px] mx-auto pb-12 animate-fadeIn">
            {/* 4 Top Metric / Stat Cards Linked to Leaderboard, Profile & Badges */}
            <PerformanceStats
                rank={userRank}
                totalStudents={totalStudents}
                prepPoints={userPoints}
                badges={userBadges}
            />

            {/* Middle 2-Column Section: Insight & Subject Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <PerformanceInsight />
                <SubjectPerformanceCard
                    performanceData={globalPerformanceData}
                    isLoading={isGlobalPerformanceLoading}
                    selectedExam={activeExam}
                    onExamChange={(exam) => setActiveExam(exam)}
                    userBadges={userBadges}
                    allBadges={allBadges}
                    userPoints={userPoints}
                />
            </div>

            {/* Leaderboard: Top 10 PrepChamps linked to GET /leaderboard */}
            <LeaderboardSection
                users={leaderboardUsers}
                currentUser={currentUserData}
                isLoading={isLeaderboardLoading}
                isFetching={isLeaderboardFetching}
                selectedExam={activeExam}
                onExamChange={(exam) => setActiveExam(exam)}
                selectedType={selectedType}
                onTypeChange={(type) => setSelectedType(type)}
            />
        </div>
    );
}

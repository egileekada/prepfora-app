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
import useExam from "@/hooks/exam/useExam";
import { useDashboardExam } from "@/components/feature/dashboard/dashboardContext";
import { IExaminationReturn } from "@/types/exam";

const calculateStreaks = (exams: IExaminationReturn[]) => {
    if (!exams || exams.length === 0) {
        return { current: 0, best: 0 };
    }

    const uniqueDays = Array.from(
        new Set(
            exams
                .map((e) => e.created_at || e.updated_at)
                .filter(Boolean)
                .map((d) => {
                    const dt = new Date(d as string);
                    if (isNaN(dt.getTime())) return null;
                    return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
                })
                .filter((t): t is number => t !== null)
        )
    ).sort((a, b) => b - a);

    if (uniqueDays.length === 0) {
        return { current: 0, best: 0 };
    }

    const ONE_DAY = 24 * 60 * 60 * 1000;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    let current = 0;
    if (uniqueDays[0] === today || uniqueDays[0] === today - ONE_DAY) {
        current = 1;
        for (let i = 1; i < uniqueDays.length; i++) {
            if (uniqueDays[i - 1] - uniqueDays[i] === ONE_DAY) {
                current++;
            } else {
                break;
            }
        }
    }

    let best = 1;
    let running = 1;
    for (let i = 1; i < uniqueDays.length; i++) {
        if (uniqueDays[i - 1] - uniqueDays[i] === ONE_DAY) {
            running++;
            if (running > best) best = running;
        } else {
            running = 1;
        }
    }

    return { current, best };
};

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
    const { useGetUserExaminations } = useExam();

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

    // 3. Fetch User's Examinations (GET /examination) for streak & performance insights
    const { data: userExamsResponse } = useGetUserExaminations(
        {
            user_id: userId,
            page: 1,
            limit: 50,
        },
        {
            name: ["performance_user_examinations", userId || ""],
            enable: Boolean(userId),
            pagination: false,
        }
    );

    const userBadges = useMemo(() => myBadgesResponse?.data || [], [myBadgesResponse]);
    const allBadges = useMemo(() => allBadgesResponse?.data || [], [allBadgesResponse]);
    const userExams = useMemo(() => userExamsResponse?.data || [], [userExamsResponse]);
    const globalPerformanceData = globalPerformanceResponse?.data || null;

    // 4. Fetch Leaderboard (Top PrepChamps) for activeExam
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

    // 5. Fetch authenticated user's leaderboard rank (GET /leaderboard/me)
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

    const streaks = useMemo(() => calculateStreaks(userExams), [userExams]);
    const totalStudents = leaderboardResponse?.pagination?.total || 0;
    const userRank = currentUserData?.rank ?? myRankResponse?.data?.rank ?? null;
    const userPoints =
        currentUserData?.points ??
        myRankResponse?.data?.prep_points ??
        userProfile?.data?.prep_points ??
        0;
    const totalExamsTaken =
        currentUserData?.totalExams ??
        myRankResponse?.data?.total_exams ??
        userExams.length;

    return (
        <div className="w-full flex flex-col gap-6 max-w-[1400px] mx-auto pb-12 animate-fadeIn">
            {/* 4 Top Metric / Stat Cards Linked to Leaderboard, Profile, Exams & Badges */}
            <PerformanceStats
                rank={userRank}
                totalStudents={totalStudents}
                prepPoints={userPoints}
                totalExams={totalExamsTaken}
                streak={streaks.current}
                bestStreak={streaks.best}
                badges={userBadges}
            />

            {/* Middle 2-Column Section: Insight & Subject Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <PerformanceInsight
                    exams={userExams}
                    streak={streaks.current}
                    bestStreak={streaks.best}
                />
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

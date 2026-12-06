"use client";

import React, { useMemo } from "react";
import { BadgeRosetteIcon, CoinIcon, FlameIcon, StarIcon } from "@/components";
import {
    ActivityItem,
    LatestMockExam,
    LeaderboardCard,
    MockExamData,
    RecentActivities,
    SubjectItem,
    SubjectPerformance,
} from "@/components/feature";
import { useDashboardExam } from "@/components/feature/dashboard/dashboardContext";
import { CustomText } from "@/components/ui";
import useAnalytics from "@/hooks/useAnalytics";
import useBadges from "@/hooks/useBadges";
import useExam from "@/hooks/exam/useExam";
import useLeaderboard from "@/hooks/useLeaderboard";
import useUser from "@/hooks/useUser";
import { IGlobalSubjectPerformance } from "@/types/analytics";
import { IExaminationReturn } from "@/types/exam";

const formatSubjectName = (name: string): string => {
    const customNames: Record<string, string> = {
        english: "English Language",
        math: "Mathematics",
        mathematics: "Mathematics",
        physics: "Physics",
        chemistry: "Chemistry",
        biology: "Biology",
        economics: "Economics",
        commerce: "Commerce",
        accounting: "Accounting",
        crs: "Christian Religious Studies (CRS)",
        irs: "Islamic Religious Studies (IRS)",
        civiceducation: "Civic Education",
        currentaffairs: "Current Affairs",
        history: "History",
        government: "Government",
        geography: "Geography",
        insurance: "Insurance",
        literature: "Literature in English",
    };
    const key = name.toLowerCase().replace(/[^a-z]/g, "");
    if (customNames[key]) return customNames[key];
    return name
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatRelativeTime = (dateString?: string | null): string => {
    if (!dateString) return "Recently";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Recently";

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
    });
};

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

    // Calculate current streak (must include today or yesterday)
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

    // Calculate longest streak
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

export default function DashboardHome() {
    const { selectedExam: navbarExam } = useDashboardExam();
    const activeExam = useMemo(() => {
        if (!navbarExam) return "jamb";
        const clean = navbarExam.toLowerCase();
        return clean === "utme" ? "jamb" : clean;
    }, [navbarExam]);

    const { useGetProfile, useGetBestScore } = useUser();
    const { data: profileResponse } = useGetProfile();
    const profile = profileResponse?.data;
    const userId =
        profile?.id ||
        (typeof window !== "undefined" ? localStorage.getItem("prepforauserid") : null) ||
        undefined;

    const isJambExam = activeExam === "jamb";
    const { data: bestScoreResponse } = useGetBestScore({
        enable: Boolean(userId) && isJambExam,
    });

    const { useGetLeaderboard, useGetMyLeaderboardRank } = useLeaderboard();
    const { useGetGlobalPerformance } = useAnalytics();
    const { useGetMyBadges } = useBadges();
    const { useGetUserExaminations } = useExam();

    // 1. Fetch Leaderboard & User Rank (same endpoints as Performance page)
    const { data: leaderboardResponse, isLoading: isLeaderboardLoading } = useGetLeaderboard(
        {
            exam_type: activeExam,
            user_id: userId,
            page: 1,
            limit: 10,
        },
        {
            name: ["leaderboard", activeExam, "", userId || ""],
            enable: Boolean(activeExam),
        }
    );

    const { data: myRankResponse, isLoading: isMyRankLoading } = useGetMyLeaderboardRank(
        {
            exam_type: activeExam,
        },
        {
            name: ["leaderboard_me", activeExam, ""],
            enable: Boolean(activeExam),
        }
    );

    // 2. Fetch Global Exam Performance (GET /analytics/performance/global)
    const {
        data: globalPerformanceResponse,
        isLoading: isGlobalPerformanceLoading,
    } = useGetGlobalPerformance();

    // 3. Fetch User's Badges (GET /badges/me)
    const { data: myBadgesResponse, isLoading: isBadgesLoading } = useGetMyBadges({
        enable: Boolean(userId),
    });

    // 4. Fetch User's Recent Examinations & Latest Mock Exam (GET /examination)
    const { data: recentExamsResponse, isLoading: isRecentExamsLoading } =
        useGetUserExaminations(
            {
                user_id: userId,
                page: 1,
                limit: 20,
            },
            {
                name: ["home_recent_examinations", userId || ""],
                enable: Boolean(userId),
                pagination: false,
            }
        );

    const { data: latestMockResponse, isLoading: isLatestMockLoading } =
        useGetUserExaminations(
            {
                user_id: userId,
                type: "mock",
                page: 1,
                limit: 1,
            },
            {
                name: ["home_latest_mock_examination", userId || ""],
                enable: Boolean(userId),
                pagination: false,
            }
        );

    const myRankData = leaderboardResponse?.data?.current_user || myRankResponse?.data || null;
    const totalStudents = leaderboardResponse?.pagination?.total || 0;
    const userBadges = useMemo(() => myBadgesResponse?.data || [], [myBadgesResponse]);
    const recentExams = useMemo(() => recentExamsResponse?.data || [], [recentExamsResponse]);

    const firstName = profile?.first_name || "there";

    // Derive stats from real endpoint data (Best Score strictly from GET /users/me/best-score for JAMB mock only)
    const bestScore = isJambExam ? (bestScoreResponse?.data?.best_score ?? 0) : 0;
    const prepPoints = myRankData?.prep_points ?? profile?.prep_points ?? 0;
    const totalExamsTaken = myRankData?.total_exams ?? recentExams.length;
    const averageScore = myRankData?.average_score ?? 0;
    const readinessPercent =
        averageScore > 0 ? Math.min(100, Math.round((averageScore / 400) * 100)) : 0;

    const streaks = useMemo(() => calculateStreaks(recentExams), [recentExams]);

    // Badge display element for the 4th stat card
    const renderBadgesVisual = () => {
        if (userBadges.length > 0) {
            const colors = [
                { bg: "bg-[#EF4444]", border: "border-red-300" },
                { bg: "bg-[#F59E0B]", border: "border-amber-300" },
                { bg: "bg-[#10B981]", border: "border-emerald-300" },
                { bg: "bg-[#6366F1]", border: "border-indigo-300" },
            ];
            return (
                <div className="flex items-center -space-x-2">
                    {userBadges.slice(0, 3).map((item, idx) => {
                        const badge = item.badge;
                        if (
                            badge.image &&
                            (badge.image.startsWith("http") || badge.image.startsWith("/"))
                        ) {
                            return (
                                <div
                                    key={badge.id || idx}
                                    title={badge.title}
                                    className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-xs bg-amber-50"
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
                                title={badge.title}
                                className={`w-8 h-8 rounded-full ${color.bg} ${color.border} text-white font-extrabold text-[10px] flex items-center justify-center shadow-xs border-2 border-white`}
                            >
                                {initials}
                            </div>
                        );
                    })}
                </div>
            );
        }

        return <BadgeRosetteIcon className="w-10 h-10 sm:w-11 sm:h-11" />;
    };

    const latestBadgeTitle = userBadges[0]?.badge?.title;

    const info = [
        {
            name: "Best Score",
            mobileName: "Readiness Score",
            value: isJambExam ? String(bestScore) : "--",
            mobileValue: isJambExam ? `${readinessPercent}` : "--",
            unit: isJambExam ? "/400" : "",
            mobileUnit: isJambExam ? "/100" : "",
            body: !isJambExam
                ? "Available for JAMB Mock only"
                : bestScore > 0
                    ? "Your best JAMB mock score"
                    : "No JAMB mock exams taken yet",
            mobileBody: !isJambExam
                ? "Available for JAMB Mock only"
                : totalExamsTaken > 0
                    ? `Based on ${totalExamsTaken} exam${totalExamsTaken > 1 ? "s" : ""}`
                    : "You have not taken any exams",
            icon: <StarIcon className="w-10 h-10 sm:w-11 sm:h-11" />,
        },
        {
            name: "Practice Streak",
            mobileName: "Practice Streak",
            value: String(streaks.current),
            mobileValue: String(streaks.current),
            unit: streaks.current === 1 ? "day" : "days",
            mobileUnit: streaks.current === 1 ? "day" : "days",
            body:
                streaks.best > 0
                    ? `Personal Best: ${streaks.best} day${streaks.best > 1 ? "s" : ""}`
                    : "Start practicing to build a streak",
            mobileBody:
                streaks.best > 0
                    ? `Personal Best: ${streaks.best} day${streaks.best > 1 ? "s" : ""}`
                    : "Start practicing today",
            icon: <FlameIcon className="w-10 h-10 sm:w-11 sm:h-11" />,
        },
        {
            name: "PrepPoints",
            mobileName: "PrepPoints",
            value: prepPoints.toLocaleString(),
            mobileValue: prepPoints.toLocaleString(),
            unit: "points",
            mobileUnit: "points",
            body:
                totalExamsTaken > 0
                    ? `Across ${totalExamsTaken} completed exam${totalExamsTaken > 1 ? "s" : ""}`
                    : "Earn points by taking exams",
            mobileBody:
                totalExamsTaken > 0
                    ? `${totalExamsTaken} exam${totalExamsTaken > 1 ? "s" : ""} completed`
                    : "Earn points by taking exams",
            icon: <CoinIcon className="w-10 h-10 sm:w-11 sm:h-11" />,
        },
        {
            name: "Recently Earned Badges",
            mobileName: "Recently Earned Badges",
            value: String(userBadges.length),
            mobileValue: String(userBadges.length),
            unit: userBadges.length === 1 ? "badge" : "badges",
            mobileUnit: userBadges.length === 1 ? "badge" : "badges",
            body: latestBadgeTitle
                ? `Latest: ${latestBadgeTitle}`
                : "Take exams to earn badges",
            mobileBody: latestBadgeTitle
                ? `Latest: ${latestBadgeTitle}`
                : "Take exams to earn badges",
            icon: renderBadgesVisual(),
        },
    ];

    // Map Global Subject Performance for the SubjectPerformance card (top 4)
    const subjectItems: SubjectItem[] = useMemo(() => {
        const perfData = globalPerformanceResponse?.data;
        if (!perfData) return [];

        const examKey = (activeExam === "neco" ? "neco" : "jamb") as "jamb" | "neco";
        const examPerf = perfData[examKey];
        if (!examPerf || !Array.isArray(examPerf.subjects)) return [];

        return [...examPerf.subjects]
            .sort(
                (a: IGlobalSubjectPerformance, b: IGlobalSubjectPerformance) =>
                    (b.accuracy_percentage ?? 0) - (a.accuracy_percentage ?? 0)
            )
            .slice(0, 4)
            .map((sub: IGlobalSubjectPerformance) => {
                const percent = Math.round(
                    sub.accuracy_percentage ?? sub.average_score_percentage ?? 0
                );
                let color = "bg-[#EF4444]";
                let textColor = "text-[#EF4444]";

                if (percent === 0) {
                    color = "bg-neutral-300";
                    textColor = "text-neutral-400";
                } else if (percent >= 70) {
                    color = "bg-[#10B981]";
                    textColor = "text-[#10B981]";
                } else if (percent >= 40) {
                    color = "bg-[#3B82F6]";
                    textColor = "text-[#3B82F6]";
                }

                const focus =
                    sub.total_questions_attempted > 0
                        ? `${sub.total_correct} correct / ${sub.total_questions_attempted} attempts`
                        : `${sub.total_examinations} exams taken`;

                return {
                    name: formatSubjectName(sub.subject),
                    percent,
                    focus,
                    color,
                    textColor,
                };
            });
    }, [globalPerformanceResponse, activeExam]);

    // Build Recent Activities from real badges + recent examinations + rank
    const activityItems: ActivityItem[] = useMemo(() => {
        const events: Array<ActivityItem & { timestamp: number }> = [];

        userBadges.forEach((b) => {
            const ts = b.earned_at ? new Date(b.earned_at).getTime() : 0;
            events.push({
                name: `Unlocked "${b.badge.title}" Badge`,
                body: b.badge.description || "Achievement unlocked!",
                time: formatRelativeTime(b.earned_at),
                timestamp: isNaN(ts) ? 0 : ts,
            });
        });

        recentExams.slice(0, 5).forEach((exam) => {
            const rawDate = exam.updated_at || exam.created_at;
            const ts = rawDate ? new Date(rawDate).getTime() : 0;
            const examTypeLabel = (exam.exam_type || "Exam").toUpperCase();
            const modeLabel = exam.type === "mock" ? "Mock Exam" : "Practice";
            const subjectsText =
                Array.isArray(exam.subjects) && exam.subjects.length > 0
                    ? exam.subjects.map(formatSubjectName).slice(0, 2).join(", ")
                    : examTypeLabel;

            const scoreText =
                exam.total_score !== null && exam.total_score !== undefined
                    ? `Scored ${exam.total_score} in ${subjectsText}.`
                    : `Answered ${exam.total_questions_answered ?? 0} questions in ${subjectsText}.`;

            events.push({
                name: `Completed ${examTypeLabel} ${modeLabel}`,
                body: scoreText,
                time: formatRelativeTime(rawDate),
                timestamp: isNaN(ts) ? 0 : ts,
            });
        });

        events.sort((a, b) => b.timestamp - a.timestamp);
        return events.slice(0, 3).map(({ name, body, time }) => ({ name, body, time }));
    }, [userBadges, recentExams]);

    // Map Latest Mock Exam from GET /examination?type=mock
    const latestMockExamData: MockExamData | null = useMemo(() => {
        const latest = latestMockResponse?.data?.[0];
        if (!latest) return null;

        const rawDate = latest.created_at || latest.updated_at;
        const formattedDate = rawDate
            ? new Date(rawDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
            })
            : "Recently";

        const examTypeTitle = (latest.exam_type || "Mock").toUpperCase();
        return {
            title: `${examTypeTitle} Mock Exam`,
            score: latest.total_score ?? 0,
            date: formattedDate,
            examId: latest.id,
        };
    }, [latestMockResponse]);

    // Compute Leaderboard Card props from GET /leaderboard & GET /leaderboard/me
    const userRank = myRankData?.rank ?? null;
    const leaderboardSubtitle = useMemo(() => {
        if (!userRank || userRank <= 0) {
            return "Take an exam to earn your rank";
        }
        if (totalStudents > 0) {
            const percentile = Math.max(
                0.1,
                Math.round((userRank / totalStudents) * 1000) / 10
            );
            return `Top ${percentile}% of ${totalStudents.toLocaleString()} students`;
        }
        return userRank <= 10 ? "Top 10 PrepChamp!" : "Keep practicing to climb!";
    }, [userRank, totalStudents]);

    return (
        <section className="flex flex-1 flex-col gap-5 sm:gap-6 pb-8 w-full">
            {/* User Greeting (Hidden on mobile, visible on desktop) */}
            <div className="hidden md:block">
                <CustomText type="title-lg" className="font-bold text-neutral-900">
                    Hello {firstName} 👋
                </CustomText>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 w-full">
                {info.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col justify-between h-[145px] sm:h-[155px] bg-white p-3.5 sm:p-5 rounded-2xl shadow-sm border border-neutral-100/60 hover:shadow-md transition-shadow"
                    >
                        <span className="text-xs sm:text-sm font-semibold text-neutral-800">
                            <span className="inline md:hidden">{item.mobileName}</span>
                            <span className="hidden md:inline">{item.name}</span>
                        </span>

                        <div className="flex items-center gap-2.5 sm:gap-3">
                            <div className="min-w-10 h-10 sm:min-w-11 sm:h-11 flex items-center justify-center shrink-0">
                                {item.icon}
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-xl sm:text-2xl font-bold text-neutral-900 leading-none">
                                        <span className="inline md:hidden">{item.mobileValue}</span>
                                        <span className="hidden md:inline">{item.value}</span>
                                    </span>
                                    {(item.mobileUnit || item.unit) && (
                                        <span className="text-[10px] sm:text-xs text-neutral-400 font-normal">
                                            <span className="inline md:hidden">{item.mobileUnit}</span>
                                            <span className="hidden md:inline">{item.unit}</span>
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <span className="text-[11px] sm:text-xs text-neutral-400 font-normal leading-tight truncate">
                            <span className="inline md:hidden">{item.mobileBody}</span>
                            <span className="hidden md:inline">{item.body}</span>
                        </span>
                    </div>
                ))}
            </div>

            {/* Row 2: Subject Performance & Recent Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 w-full items-start">
                <div className="lg:col-span-7 flex flex-col gap-4">
                    <SubjectPerformance
                        subjects={subjectItems}
                        isLoading={isGlobalPerformanceLoading}
                        isEmpty={!isGlobalPerformanceLoading && subjectItems.length === 0}
                    />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-4">
                    <RecentActivities
                        activities={activityItems}
                        isLoading={isRecentExamsLoading || isBadgesLoading}
                        isEmpty={
                            !isRecentExamsLoading &&
                            !isBadgesLoading &&
                            activityItems.length === 0
                        }
                    />
                </div>
            </div>

            {/* Row 3: Latest Mock Exam & Leaderboard */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 w-full items-start">
                <div className="lg:col-span-7 flex flex-col gap-4">
                    <LatestMockExam
                        mockExam={latestMockExamData}
                        isLoading={isLatestMockLoading}
                        isEmpty={!isLatestMockLoading && !latestMockExamData}
                    />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-4">
                    <LeaderboardCard
                        rank={userRank}
                        percentile={leaderboardSubtitle}
                        isLoading={isLeaderboardLoading || isMyRankLoading}
                    />
                </div>
            </div>
        </section>
    );
}

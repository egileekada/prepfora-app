"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { MOCK_SUBJECT_PERFORMANCES, SubjectPerformanceItem } from "./performanceTypes";
import { IGlobalExamPerformanceResponse, IGlobalSubjectPerformance } from "@/types/analytics";
import { IUserBadgeDetailResponse, IBadge } from "@/types/badges";

const EXAMS = ["JAMB", "NECO", "WAEC", "Post-UTME"];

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

const getStatusColor = (item: { percent: number; status: string }) => {
    if (item.percent === 0) return "text-neutral-400";
    if (item.status === "strong") return "text-[#10B981]";
    if (item.status === "stable") return "text-[#2563EB]";
    return "text-[#EF4444]";
};

const getBarColor = (item: { percent: number; status: string }) => {
    if (item.percent === 0) return "bg-transparent";
    if (item.status === "strong") return "bg-[#10B981]";
    if (item.status === "stable") return "bg-[#2563EB]";
    return "bg-[#EF4444]";
};

interface SubjectPerformanceCardProps {
    performanceData?: IGlobalExamPerformanceResponse | null;
    isLoading?: boolean;
    selectedExam?: string;
    onExamChange?: (exam: string) => void;
    userBadges?: IUserBadgeDetailResponse[] | null;
    allBadges?: IBadge[] | null;
    userPoints?: number | null;
}

export default function SubjectPerformanceCard({
    performanceData,
    isLoading = false,
    selectedExam: propSelectedExam,
    onExamChange,
    userBadges,
    allBadges,
    userPoints,
}: SubjectPerformanceCardProps) {
    const [internalExam, setInternalExam] = useState("JAMB");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [showAllSubjects, setShowAllSubjects] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentExam = (propSelectedExam || internalExam).toUpperCase();

    const handleSelectExam = (exam: string) => {
        if (onExamChange) {
            onExamChange(exam.toLowerCase());
        } else {
            setInternalExam(exam);
        }
        setIsDropdownOpen(false);
        setShowAllSubjects(false);
    };

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Extract subjects from global performance response
    const displayedSubjects = useMemo(() => {
        if (!performanceData) {
            return MOCK_SUBJECT_PERFORMANCES;
        }

        const examKey = currentExam.toLowerCase() as "jamb" | "neco";
        const examPerformance = performanceData[examKey];

        if (!examPerformance || !Array.isArray(examPerformance.subjects)) {
            if (currentExam === "WAEC" || currentExam === "POST-UTME") {
                return [];
            }
            return MOCK_SUBJECT_PERFORMANCES;
        }

        // Map global subjects to SubjectPerformanceItem format
        const mapped: SubjectPerformanceItem[] = examPerformance.subjects.map(
            (sub: IGlobalSubjectPerformance) => {
                const percent = Math.round(sub.accuracy_percentage ?? sub.average_score_percentage ?? 0);
                let status: "needs-attention" | "strong" | "stable" = "needs-attention";
                if (percent >= 70) status = "strong";
                else if (percent >= 40) status = "stable";

                let focusText = `${sub.total_examinations} exams taken`;
                if (sub.total_questions_attempted > 0) {
                    focusText = `${sub.total_correct} correct / ${sub.total_questions_attempted} attempts`;
                }

                return {
                    id: sub.subject,
                    name: formatSubjectName(sub.subject),
                    percent,
                    status,
                    focus: focusText,
                };
            }
        );

        // Sort so subjects with attempts or higher exams come first
        mapped.sort((a, b) => b.percent - a.percent);

        return mapped;
    }, [performanceData, currentExam]);

    // Calculate next badge to unlock
    const nextBadgeInfo = useMemo(() => {
        const earnedCodes = new Set(
            userBadges?.map((b) => b.badge.code || b.badge.id) || []
        );

        if (allBadges && allBadges.length > 0) {
            const next = allBadges.find((b) => !earnedCodes.has(b.code || b.id));
            if (next) {
                let progress = 60;
                if (next.points_required > 0 && userPoints !== undefined && userPoints !== null) {
                    progress = Math.min(
                        100,
                        Math.max(10, Math.round((userPoints / next.points_required) * 100))
                    );
                }
                return {
                    title: next.title,
                    description: next.description || "Keep practicing to unlock this badge!",
                    progress,
                    isCompleted: false,
                };
            }

            if (userBadges && userBadges.length > 0) {
                return {
                    title: "All Badges Unlocked!",
                    description: "Outstanding! You've achieved all currently available badges.",
                    progress: 100,
                    isCompleted: true,
                };
            }
        }

        // Fallback default
        return {
            title: "Next Badge",
            description: "Complete more practice exams to climb the ranks and earn new badges",
            progress: 70,
            isCompleted: false,
        };
    }, [userBadges, allBadges, userPoints]);

    const visibleSubjects = showAllSubjects
        ? displayedSubjects
        : displayedSubjects.slice(0, 4);

    return (
        <div className="flex flex-col gap-4">
            {/* Subject Performance Box */}
            <div className="w-full bg-white border border-[#E2EAF4] rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-5">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-900">
                        Subject Performance
                    </h3>

                    {/* Exam Selector Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            type="button"
                            onClick={() => setIsDropdownOpen((prev) => !prev)}
                            className="h-9 px-3.5 bg-white border border-neutral-300 rounded-xl text-xs font-semibold text-neutral-700 hover:border-neutral-400 flex items-center gap-2 cursor-pointer shadow-xs"
                        >
                            <span>{currentExam}</span>
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                className={`transition-transform duration-200 ${
                                    isDropdownOpen ? "rotate-180" : ""
                                }`}
                            >
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-1.5 w-32 bg-white border border-neutral-200 rounded-xl shadow-lg py-1 z-20">
                                {EXAMS.map((exam) => (
                                    <button
                                        key={exam}
                                        type="button"
                                        onClick={() => handleSelectExam(exam)}
                                        className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                                            currentExam === exam
                                                ? "bg-primary-50 text-primary-300 font-bold"
                                                : "text-neutral-700 hover:bg-neutral-50"
                                        }`}
                                    >
                                        {exam}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-end gap-3 text-[11px] text-neutral-600 font-medium">
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#EF4444] inline-block" />
                        <span>Needs Attention</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981] inline-block" />
                        <span>Strong Performance</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB] inline-block" />
                        <span>Stable</span>
                    </div>
                </div>

                {/* Loading Skeleton */}
                {isLoading && displayedSubjects.length === 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-pulse">
                        {[1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className="h-24 bg-neutral-100 rounded-2xl border border-neutral-200"
                            />
                        ))}
                    </div>
                )}

                {/* Empty State for unrecorded exam types */}
                {!isLoading && displayedSubjects.length === 0 && (
                    <div className="py-8 flex flex-col items-center justify-center text-center text-neutral-400 bg-neutral-50/60 rounded-2xl border border-dashed border-neutral-200 p-6">
                        <p className="text-sm font-semibold text-neutral-700">
                            No performance records for {currentExam}
                        </p>
                        <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                            Global performance metrics will appear as candidates complete exams in this category.
                        </p>
                    </div>
                )}

                {/* Grid of Subjects */}
                {displayedSubjects.length > 0 && (
                    <div className="flex flex-col gap-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {visibleSubjects.map((subject) => (
                                <div
                                    key={subject.id}
                                    className="bg-white border border-[#E2EAF4] rounded-2xl p-3.5 flex flex-col gap-2 shadow-2xs hover:border-neutral-300 transition-colors"
                                >
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-semibold text-neutral-900 truncate">
                                            {subject.name}
                                        </span>
                                        <span className={`font-bold ${getStatusColor(subject)}`}>
                                            {subject.percent}%
                                        </span>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="w-full h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${getBarColor(
                                                subject
                                            )}`}
                                            style={{ width: `${subject.percent}%` }}
                                        />
                                    </div>

                                    <div className="text-[10px] sm:text-[11px] text-neutral-400 font-medium truncate">
                                        {subject.focus}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Expand / Collapse toggle if there are more than 4 subjects */}
                        {displayedSubjects.length > 4 && (
                            <div className="flex justify-center pt-1">
                                <button
                                    type="button"
                                    onClick={() => setShowAllSubjects((prev) => !prev)}
                                    className="text-xs font-semibold text-primary-300 hover:text-primary-400 flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                    <span>
                                        {showAllSubjects
                                            ? "Show less"
                                            : `Show all (${displayedSubjects.length}) subjects`}
                                    </span>
                                    <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        className={`transition-transform duration-200 ${
                                            showAllSubjects ? "rotate-180" : ""
                                        }`}
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Next Badge Card */}
            <div className="w-full bg-[#DCF3E8] border border-[#BDEBD0] rounded-3xl p-5 flex flex-col gap-2.5 shadow-2xs">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#0B4632]">
                        {nextBadgeInfo.isCompleted ? "Achievements" : "Next Badge"}
                    </span>

                    {/* Medal Icon */}
                    <div className="w-6 h-6 flex items-center justify-center">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                            {/* Ribbons */}
                            <path
                                d="M8.5 13.5L5 22L12 18.5L19 22L15.5 13.5"
                                fill="#EA580C"
                                stroke="#C2410C"
                                strokeWidth="0.8"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M12 18.5L19 22L15.5 13.5L12 14.5"
                                fill="#F97316"
                            />
                            {/* Outer Medal Circle */}
                            <circle
                                cx="12"
                                cy="9"
                                r="7.5"
                                fill="#FBBF24"
                                stroke="#D97706"
                                strokeWidth="1"
                            />
                            {/* Inner Circle */}
                            <circle
                                cx="12"
                                cy="9"
                                r="5.5"
                                fill="#F59E0B"
                            />
                            {/* Star Icon in Medal */}
                            <path
                                d="M12 5.5L13.2 8L16 8.3L13.9 10.1L14.5 12.8L12 11.4L9.5 12.8L10.1 10.1L8 8.3L10.8 8L12 5.5Z"
                                fill="#FFFBEB"
                            />
                        </svg>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-white/70 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#059669] rounded-full transition-all duration-500"
                        style={{ width: `${nextBadgeInfo.progress}%` }}
                    />
                </div>

                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-[#0B4632]">
                        {nextBadgeInfo.title}
                    </span>
                    <p className="text-xs text-[#065F46] font-medium leading-relaxed">
                        {nextBadgeInfo.description}
                    </p>
                </div>
            </div>
        </div>
    );
}

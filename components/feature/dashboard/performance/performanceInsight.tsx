"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { IntensityLevel } from "./performanceTypes";
import { IExaminationReturn } from "@/types/exam";

type BlockLevel = IntensityLevel | "none";

interface TimelineCell {
    dateLabel: string;
    count: number;
    level: BlockLevel;
}

const TIME_RANGES = ["Last 14 days", "Last 28 days", "Last 42 days"];

interface PerformanceInsightProps {
    exams?: IExaminationReturn[];
    streak?: number;
    bestStreak?: number;
}

export default function PerformanceInsight({
    exams = [],
    streak = 0,
    bestStreak = 0,
}: PerformanceInsightProps) {
    const [selectedRange, setSelectedRange] = useState("Last 14 days");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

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

    // Map exam counts per calendar day (YYYY-MM-DD)
    const examsByDay = useMemo(() => {
        const counts = new Map<string, number>();
        exams.forEach((exam) => {
            const rawDate = exam.created_at || exam.updated_at;
            if (!rawDate) return;
            const dt = new Date(rawDate);
            if (isNaN(dt.getTime())) return;
            const key = `${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}`;
            counts.set(key, (counts.get(key) || 0) + 1);
        });
        return counts;
    }, [exams]);

    // Build real heatmap rows based on selectedRange
    const timelineRows = useMemo<TimelineCell[][]>(() => {
        const totalDays =
            selectedRange === "Last 42 days"
                ? 42
                : selectedRange === "Last 28 days"
                ? 28
                : 14;

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const cells: TimelineCell[] = [];

        for (let i = totalDays - 1; i >= 0; i--) {
            const day = new Date(today);
            day.setDate(today.getDate() - i);
            const key = `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;
            const count = examsByDay.get(key) || 0;

            let level: BlockLevel = "none";
            if (count >= 3) level = "high";
            else if (count === 2) level = "mid";
            else if (count === 1) level = "low";

            cells.push({
                dateLabel: day.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                }),
                count,
                level,
            });
        }

        const rows: TimelineCell[][] = [];
        for (let i = 0; i < cells.length; i += 7) {
            rows.push(cells.slice(i, i + 7));
        }
        return rows;
    }, [examsByDay, selectedRange]);

    // Derive Current Pace from real last 7 days vs previous 7 days
    const paceInsight = useMemo(() => {
        const ONE_DAY = 24 * 60 * 60 * 1000;
        const now = Date.now();
        let thisWeek = 0;
        let lastWeek = 0;

        exams.forEach((exam) => {
            const rawDate = exam.created_at || exam.updated_at;
            if (!rawDate) return;
            const ts = new Date(rawDate).getTime();
            if (isNaN(ts)) return;
            const diffDays = (now - ts) / ONE_DAY;
            if (diffDays <= 7) thisWeek++;
            else if (diffDays <= 14) lastWeek++;
        });

        if (exams.length === 0) {
            return {
                heading: "Getting Started",
                body: "Take your first practice or mock exam to start tracking your study pace.",
            };
        }

        if (thisWeek > lastWeek) {
            const pct =
                lastWeek > 0
                    ? Math.round(((thisWeek - lastWeek) / lastWeek) * 100)
                    : 100;
            return {
                heading: "Gaining Momentum",
                body:
                    lastWeek > 0
                        ? `You completed ${thisWeek} exam${thisWeek > 1 ? "s" : ""} this week — ${pct}% more than last week.`
                        : `You completed ${thisWeek} exam${thisWeek > 1 ? "s" : ""} this week. Keep up this great start!`,
            };
        }

        if (thisWeek === lastWeek && thisWeek > 0) {
            return {
                heading: "Steady Pace",
                body: `You completed ${thisWeek} exam${thisWeek > 1 ? "s" : ""} this week, matching last week's pace.`,
            };
        }

        return {
            heading: "Time to Practice",
            body:
                lastWeek > 0
                    ? `You completed ${thisWeek} exam${thisWeek === 1 ? "" : "s"} this week vs ${lastWeek} last week. Try a quick session!`
                    : `You have ${exams.length} total exam${exams.length > 1 ? "s" : ""} completed. Practice today to build momentum!`,
        };
    }, [exams]);

    // Derive Daily Habit from real streak & bestStreak
    const habitInsight = useMemo(() => {
        if (streak >= 3) {
            return {
                heading: "Consistent",
                body: `${streak}-day practice streak${bestStreak > streak ? ` (Best: ${bestStreak} days)` : ""}`,
            };
        }
        if (streak > 0) {
            return {
                heading: "Building Habit",
                body: `${streak}-day practice streak${bestStreak > streak ? ` · Personal best: ${bestStreak} days` : ""}`,
            };
        }
        return {
            heading: "Start a Streak",
            body:
                bestStreak > 0
                    ? `Personal best: ${bestStreak} day${bestStreak > 1 ? "s" : ""}. Practice today to restart!`
                    : "Practice daily to build your study streak",
        };
    }, [streak, bestStreak]);

    const getIntensityColor = (level: BlockLevel) => {
        if (level === "none") return "bg-[#F1F5F9]";
        if (level === "low") return "bg-[#C7D9FA]";
        if (level === "mid") return "bg-[#4F82F1]";
        return "bg-[#0B2564]";
    };

    return (
        <div className="w-full bg-white border border-[#E2EAF4] rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900">
                    Performance Insight
                </h3>

                {/* Time Range Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setIsDropdownOpen((prev) => !prev)}
                        className="h-9 px-3.5 bg-white border border-neutral-300 rounded-xl text-xs font-semibold text-neutral-700 hover:border-neutral-400 flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                        <span>{selectedRange}</span>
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
                        <div className="absolute right-0 mt-1.5 w-36 bg-white border border-neutral-200 rounded-xl shadow-lg py-1 z-20">
                            {TIME_RANGES.map((range) => (
                                <button
                                    key={range}
                                    type="button"
                                    onClick={() => {
                                        setSelectedRange(range);
                                        setIsDropdownOpen(false);
                                    }}
                                    className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                                        selectedRange === range
                                            ? "bg-primary-50 text-primary-300 font-bold"
                                            : "text-neutral-700 hover:bg-neutral-50"
                                    }`}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Insight Pills Side by Side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Current Pace Pill */}
                <div className="bg-[#EDF3FD] rounded-2xl p-4 flex flex-col justify-between">
                    <div>
                        <span className="text-xs font-semibold text-primary-300">
                            Current Pace
                        </span>
                        <h4 className="text-sm font-bold text-neutral-900 mt-1">
                            {paceInsight.heading}
                        </h4>
                        <p className="text-xs text-neutral-600 leading-relaxed mt-1">
                            {paceInsight.body}
                        </p>
                    </div>
                </div>

                {/* Daily Habit Pill */}
                <div className="bg-[#E8FAF3] rounded-2xl p-4 flex flex-col justify-between">
                    <div>
                        <span className="text-xs font-semibold text-[#059669]">
                            Daily Habit
                        </span>
                        <h4 className="text-sm font-bold text-neutral-900 mt-1">
                            {habitInsight.heading}
                        </h4>
                        <p className="text-xs text-neutral-600 leading-relaxed mt-1">
                            {habitInsight.body}
                        </p>
                    </div>
                </div>
            </div>

            {/* Practice Intensity Timeline */}
            <div className="flex flex-col gap-2.5 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-900">
                        Practice Intensity timeline
                    </span>

                    {/* Legend */}
                    <div className="flex items-center gap-3 text-[11px] text-neutral-500 font-medium">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-[#C7D9FA] inline-block" />
                            <span>Low Intensity</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-[#4F82F1] inline-block" />
                            <span>Mid Intensity</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-[#0B2564] inline-block" />
                            <span>High Intensity</span>
                        </div>
                    </div>
                </div>

                {/* Heatmap Blocks (7 columns per row) */}
                <div className="flex flex-col gap-2 my-1">
                    {timelineRows.map((row, rIdx) => (
                        <div key={rIdx} className="grid grid-cols-7 gap-2.5">
                            {row.map((cell, cIdx) => (
                                <div
                                    key={cIdx}
                                    title={`${cell.dateLabel}: ${cell.count} exam${cell.count === 1 ? "" : "s"}`}
                                    className={`h-9 rounded-xl transition-transform hover:scale-105 ${getIntensityColor(
                                        cell.level
                                    )}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>

                {/* Footer Labels */}
                <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-1">
                    <span>Darker blocks represent higher practice volume.</span>
                    <span>Each block represents each day</span>
                </div>
            </div>
        </div>
    );
}

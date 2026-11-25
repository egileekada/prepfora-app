"use client";

import React from "react";
import { ExamHistoryItem } from "./mockExamTypes";

interface ExamHistoryTableProps {
    items: ExamHistoryItem[];
    onViewAnalysis: (item: ExamHistoryItem) => void;
    isLoading?: boolean;
    isFetching?: boolean;
    pagination?: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        perPage: number;
        onPageChange: (page: number) => void;
    };
}

export default function ExamHistoryTable({
    items,
    onViewAnalysis,
    isLoading = false,
    isFetching = false,
    pagination,
}: ExamHistoryTableProps) {
    return (
        <section className="w-full flex flex-col gap-4 mt-8 pb-10">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-neutral-900">
                    Recent Exam History
                </h3>
                {isFetching && (
                    <span className="text-xs text-primary-400 font-medium animate-pulse">
                        Syncing mock exams...
                    </span>
                )}
            </div>

            <div className="w-full bg-white rounded-2xl border border-[#E2EAF4] shadow-xs overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                        <tr className="border-b border-neutral-150">
                            <th className="py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                                EXAM TITLE
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                                DATE
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                                SCORE
                            </th>
                            <th className="py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                                ACTION
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                        {isLoading ? (
                            <tr>
                                <td colSpan={4} className="py-12 text-center text-sm text-neutral-500">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <svg className="animate-spin h-6 w-6 text-primary-300" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                                        </svg>
                                        <span className="font-medium text-neutral-600">Loading mock examinations...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : items.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="py-12 text-center text-sm text-neutral-500">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-1">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                                <line x1="8" y1="21" x2="16" y2="21" />
                                                <line x1="12" y1="17" x2="12" y2="21" />
                                            </svg>
                                        </div>
                                        <span className="font-semibold text-neutral-800 text-base">No mock examinations found</span>
                                        <span className="text-xs text-neutral-500 max-w-sm">
                                            Start a mock exam from any active curriculum above to test your skills and see your recorded history and analysis here.
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            items.map((item) => (
                                <tr key={item.id} className="hover:bg-neutral-50/60 transition-colors">
                                    <td className="py-4 px-6 text-sm font-bold text-neutral-900">
                                        {item.examTitle}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-neutral-600 font-normal">
                                        {item.date}
                                    </td>
                                    <td className="py-4 px-6 text-sm font-bold">
                                        <span
                                            className={
                                                item.scoreColor === "green"
                                                    ? "text-[#10B981]"
                                                    : "text-[#EF4444]"
                                            }
                                        >
                                            {item.score}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-sm">
                                        <button
                                            type="button"
                                            onClick={() => onViewAnalysis(item)}
                                            className="text-[#2563EB] font-semibold hover:underline cursor-pointer transition-colors"
                                        >
                                            View Analysis
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-between flex-wrap gap-3 pt-3 border-t border-neutral-150 px-2 mt-1">
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-neutral-600 font-medium">
                            Showing{" "}
                            {pagination.totalItems === 0
                                ? 0
                                : (pagination.currentPage - 1) * pagination.perPage + 1}
                            –
                            {Math.min(
                                pagination.currentPage * pagination.perPage,
                                pagination.totalItems
                            )}{" "}
                            of {pagination.totalItems} mock exams
                        </span>
                        {isFetching && (
                            <span className="text-[11px] text-primary-400 font-medium animate-pulse">
                                Syncing...
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5">
                        {/* Prev Button */}
                        <button
                            type="button"
                            onClick={() => pagination.onPageChange(Math.max(1, pagination.currentPage - 1))}
                            disabled={pagination.currentPage <= 1 || isFetching}
                            className="h-8 px-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-neutral-700 flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                            <span className="hidden xs:inline">Prev</span>
                        </button>

                        {/* Page Numbers */}
                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                            .filter((pageNum) => {
                                return (
                                    pageNum === 1 ||
                                    pageNum === pagination.totalPages ||
                                    Math.abs(pageNum - pagination.currentPage) <= 1
                                );
                            })
                            .map((pageNum, idx, arr) => {
                                const prevPageNum = arr[idx - 1];
                                const isGap = prevPageNum && pageNum - prevPageNum > 1;
                                const isActive = pageNum === pagination.currentPage;

                                return (
                                    <React.Fragment key={pageNum}>
                                        {isGap && <span className="px-1 text-xs text-neutral-400">...</span>}
                                        <button
                                            type="button"
                                            onClick={() => pagination.onPageChange(pageNum)}
                                            disabled={isFetching}
                                            className={`w-8 h-8 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-center ${
                                                isActive
                                                    ? "bg-primary-300 text-white shadow-2xs"
                                                    : "bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200"
                                            }`}
                                        >
                                            {pageNum}
                                        </button>
                                    </React.Fragment>
                                );
                            })}

                        {/* Next Button */}
                        <button
                            type="button"
                            onClick={() => pagination.onPageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))}
                            disabled={pagination.currentPage >= pagination.totalPages || isFetching}
                            className="h-8 px-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-neutral-700 flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                        >
                            <span className="hidden xs:inline">Next</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}

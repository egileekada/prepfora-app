"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import useExam from "@/hooks/exam/useExam";
import { ExamQuestion, Option, MOCK_EXAM_QUESTIONS } from "@/components/feature/exam/mockExamData";
import { Logo } from "@/components";

interface SubjectSection {
    subject: string;
    label: string;
    startIndex: number;
    endIndex: number;
    count: number;
}

function CorrectionsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const examinationId = searchParams.get("id") || searchParams.get("examinationId") || "";
    const rawSubject = (searchParams.get("subject") || "mathematics").trim().toLowerCase();
    const rawSubjectsParam = searchParams.get("subjects") || "";
    const typeParam = (searchParams.get("type") || searchParams.get("exam") || "utme").trim().toLowerCase();
    const initialQuestionParam = parseInt(searchParams.get("q") || "1", 10);

    const { useGetExaminationById, useGetMultiSubjectQuestions } = useExam();

    // Fetch examination from backend if id is provided
    const { data: examinationData, isLoading: isExamLoading } = useGetExaminationById(
        examinationId || undefined
    );

    // Resolved subjects
    const subjectsList = useMemo(() => {
        if (rawSubjectsParam) {
            const list = rawSubjectsParam
                .split(",")
                .map((s) => s.trim().toLowerCase())
                .filter(Boolean);
            if (list.length > 0) return list;
        }
        if (examinationData?.data?.subjects && examinationData.data.subjects.length > 0) {
            return examinationData.data.subjects.map((s) => s.trim().toLowerCase());
        }
        return [rawSubject];
    }, [rawSubjectsParam, examinationData?.data?.subjects, rawSubject]);

    // Local state for loaded questions and answers
    const [questions, setQuestions] = useState<ExamQuestion[]>([]);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [timeSpentSeconds, setTimeSpentSeconds] = useState<number>(0);
    const [currentSubjectIndex, setCurrentSubjectIndex] = useState<number>(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

    const formatSubjectLabel = (sub: string) =>
        sub
            .split(/[-_\s]+/)
            .filter(Boolean)
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(" ");

    // Fetch questions from API if not already cached
    const { questionsBySubject, isLoading: isQuestionsLoading } = useGetMultiSubjectQuestions(
        subjectsList,
        20,
        "",
        typeParam,
        questions.length === 0 && !examinationId
    );

    // Load from localStorage or API
    useEffect(() => {
        if (typeof window === "undefined") return;

        let loadedQuestions: ExamQuestion[] = [];
        let loadedAnswers: Record<number, string> = {};
        let loadedTime = 0;

        // Try examinationId-specific storage
        if (examinationId) {
            const storedQ = localStorage.getItem(`prepfora_corrections_questions_${examinationId}`);
            const storedA = localStorage.getItem(`prepfora_corrections_answers_${examinationId}`);
            const storedT = localStorage.getItem(`prepfora_corrections_time_${examinationId}`);
            if (storedQ) {
                try {
                    loadedQuestions = JSON.parse(storedQ);
                } catch (e) {
                    console.error("Failed to parse cached questions:", e);
                }
            }
            if (storedA) {
                try {
                    loadedAnswers = JSON.parse(storedA);
                } catch (e) {
                    console.error("Failed to parse cached answers:", e);
                }
            }
            if (storedT) {
                loadedTime = parseInt(storedT, 10) || 0;
            }
        }

        // Try generic recent storage if not found
        if (loadedQuestions.length === 0) {
            const genericQ = localStorage.getItem("prepfora_corrections_questions");
            const genericA = localStorage.getItem("prepfora_corrections_answers");
            const genericT = localStorage.getItem("prepfora_corrections_time");
            if (genericQ) {
                try {
                    loadedQuestions = JSON.parse(genericQ);
                } catch (e) {
                    console.error("Failed to parse generic questions:", e);
                }
            }
            if (genericA) {
                try {
                    loadedAnswers = JSON.parse(genericA);
                } catch (e) {
                    console.error("Failed to parse generic answers:", e);
                }
            }
            if (genericT) {
                loadedTime = parseInt(genericT, 10) || 0;
            }
        }

        if (loadedQuestions.length > 0) {
            setQuestions(loadedQuestions);
            setUserAnswers(loadedAnswers);
            setTimeSpentSeconds(loadedTime);
        }
    }, [examinationId]);

    // If no questions in localStorage, map from API response
    useEffect(() => {
        if (questions.length > 0) return;

        if (questionsBySubject && questionsBySubject.length > 0) {
            const mapped: ExamQuestion[] = [];

            questionsBySubject.forEach(({ subject, items }) => {
                if (!items || items.length === 0) return;
                const subjectDisplay = formatSubjectLabel(subject);

                items.forEach((item, index) => {
                    const optionsList: Option[] = [];
                    if (item.option && typeof item.option === "object") {
                        const optionKeys = ["a", "b", "c", "d", "e"] as const;
                        optionKeys.forEach((key) => {
                            const val = item.option?.[key];
                            if (val && typeof val === "string" && val.trim()) {
                                optionsList.push({
                                    id: key.toUpperCase() as "A" | "B" | "C" | "D",
                                    text: val.trim(),
                                });
                            }
                        });
                    }

                    mapped.push({
                        id: typeof item.id === "number" ? item.id : Number(item.id) || mapped.length + index + 1,
                        type: "multiple-choice",
                        subject: subjectDisplay,
                        year: item.examyear || undefined,
                        prompt: item.question || "",
                        topicSubtitle: item.section || undefined,
                        options: optionsList.length > 0 ? optionsList : undefined,
                        correctAnswer: (item.answer || "").trim().toUpperCase(),
                        passageContent: item.hasPassage ? item.section : undefined,
                        essayInstructionTopic: item.solution || undefined,
                    });
                });
            });

            if (mapped.length > 0) {
                setQuestions(mapped);
            }
        } else if (!isQuestionsLoading && questions.length === 0) {
            // Fallback mock questions for preview if neither storage nor API has items
            setQuestions(MOCK_EXAM_QUESTIONS);
        }
    }, [questionsBySubject, isQuestionsLoading, questions.length]);

    // Group questions by subject sections
    const subjectSections: SubjectSection[] = useMemo(() => {
        if (!questions || questions.length === 0) return [];

        const sectionsMap = new Map<string, { startIndex: number; endIndex: number; count: number }>();

        questions.forEach((q, index) => {
            const sub = q.subject || "Mathematics";
            if (!sectionsMap.has(sub)) {
                sectionsMap.set(sub, {
                    startIndex: index,
                    endIndex: index,
                    count: 1,
                });
            } else {
                const current = sectionsMap.get(sub)!;
                current.endIndex = index;
                current.count += 1;
            }
        });

        return Array.from(sectionsMap.entries()).map(([sub, data]) => ({
            subject: sub,
            label: sub,
            startIndex: data.startIndex,
            endIndex: data.endIndex,
            count: data.count,
        }));
    }, [questions]);

    // Set initial question if passed via ?q=
    useEffect(() => {
        if (initialQuestionParam > 0 && questions.length > 0) {
            const targetIndex = Math.min(initialQuestionParam - 1, questions.length - 1);
            setCurrentQuestionIndex(targetIndex);

            // Find matching subject section
            const foundSubjIdx = subjectSections.findIndex(
                (s) => targetIndex >= s.startIndex && targetIndex <= s.endIndex
            );
            if (foundSubjIdx !== -1) {
                setCurrentSubjectIndex(foundSubjIdx);
            }
        }
    }, [initialQuestionParam, questions.length, subjectSections]);

    // Active subject section
    const currentSection = subjectSections[currentSubjectIndex] || {
        subject: "Mathematics",
        label: "Mathematics",
        startIndex: 0,
        endIndex: Math.max(0, questions.length - 1),
        count: questions.length || 1,
    };

    // Questions belonging strictly to the active subject section
    const currentSubjectQuestions = useMemo(() => {
        if (questions.length === 0) return [];
        return questions.slice(currentSection.startIndex, currentSection.endIndex + 1);
    }, [questions, currentSection]);

    // Active question relative to the current section
    const activeQuestion = questions[currentQuestionIndex] || currentSubjectQuestions[0] || questions[0];

    // Stats for current subject
    const subjectAttemptedCount = useMemo(() => {
        if (!currentSubjectQuestions || currentSubjectQuestions.length === 0) return 0;
        let count = 0;
        for (let i = currentSection.startIndex; i <= currentSection.endIndex; i++) {
            if ((userAnswers[i] || "").trim().length > 0) {
                count++;
            }
        }
        return count;
    }, [currentSubjectQuestions, currentSection, userAnswers]);

    // Total subjects completed
    const completedSubjectsCount = useMemo(() => {
        if (subjectSections.length === 0) return 0;
        let completed = 0;
        subjectSections.forEach((sec) => {
            let allAnswered = true;
            for (let i = sec.startIndex; i <= sec.endIndex; i++) {
                if (!(userAnswers[i] || "").trim()) {
                    allAnswered = false;
                    break;
                }
            }
            if (allAnswered && sec.count > 0) completed++;
        });
        return completed;
    }, [subjectSections, userAnswers]);

    // Handler when user clicks on a subject in the left sidebar
    const handleSelectSubject = (index: number) => {
        setCurrentSubjectIndex(index);
        const sec = subjectSections[index];
        if (sec) {
            setCurrentQuestionIndex(sec.startIndex);
        }
    };

    // Handler when user clicks a question number in the navigator
    const handleSelectQuestion = (globalIndex: number) => {
        setCurrentQuestionIndex(globalIndex);
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < currentSection.endIndex) {
            setCurrentQuestionIndex((prev) => prev + 1);
        } else if (currentSubjectIndex < subjectSections.length - 1) {
            handleSelectSubject(currentSubjectIndex + 1);
        }
    };

    const handlePrevQuestion = () => {
        if (currentQuestionIndex > currentSection.startIndex) {
            setCurrentQuestionIndex((prev) => prev - 1);
        } else if (currentSubjectIndex > 0) {
            const prevSec = subjectSections[currentSubjectIndex - 1];
            setCurrentSubjectIndex(currentSubjectIndex - 1);
            if (prevSec) {
                setCurrentQuestionIndex(prevSec.endIndex);
            }
        }
    };

    // Current question answer status
    const currentCorrectAnswer = (activeQuestion?.correctAnswer || "D").trim().toUpperCase();
    const currentUserAnswer = (userAnswers[currentQuestionIndex] || "").trim().toUpperCase();
    const isAttempted = Boolean(currentUserAnswer);
    const isCorrect = isAttempted && currentUserAnswer === currentCorrectAnswer;

    // Number within subject section (1-based)
    const questionNumberInSubject = currentQuestionIndex - currentSection.startIndex + 1;

    // Formatted time spent
    const formatTimeSpent = (secs: number) => {
        if (secs <= 0) return "0 Seconds";
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        if (m === 0) return `${s} Seconds`;
        return `${m}m ${s}s`;
    };

    // Loading State
    if ((isExamLoading || isQuestionsLoading) && questions.length === 0) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 rounded-full border-3 border-primary-100 border-t-primary-300 animate-spin mb-4" />
                <h2 className="text-lg font-bold text-neutral-800">Loading Corrections...</h2>
                <p className="text-sm text-neutral-500 mt-1">Fetching questions and answers from the server.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col animate-fadeIn">
            {/* Top Navigation Bar */}
            <header className="w-full bg-white border-b border-neutral-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-2xs sticky top-0 z-40">
                <div className="flex items-center gap-3">
                    <Link
                        href="/dashboard/home"
                        className="text-lg sm:text-xl font-bold tracking-tight text-primary-400 hover:opacity-90 transition-opacity"
                    >
                        <Logo width={129} />
                    </Link>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => router.push("/dashboard/practice")}
                        className="border border-[#EF4444] text-[#EF4444] hover:bg-red-50 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full transition-colors cursor-pointer shadow-2xs whitespace-nowrap"
                    >
                        Start Another Test
                    </button>

                    <button
                        type="button"
                        onClick={() => router.push("/dashboard/home")}
                        className="w-8 h-8 rounded-full border border-neutral-300 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Exit corrections"
                        title="Close corrections"
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Corrections Subheader Title */}
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2">
                <span className="text-xs sm:text-sm font-semibold text-[#EF4444] uppercase tracking-wider block">
                    Corrections
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-0.5">
                    {currentSection.label}
                </h1>
            </div>

            {/* Main Container */}
            <div className="w-full max-w-[1440px] mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 items-start flex-1">
                {/* Left Column: Subjects Sidebar */}
                <aside className="w-full lg:w-[260px] flex-shrink-0 bg-white border border-[#E2EAF4] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col gap-3">
                    <div className="bg-sky-50 text-sky-800 text-xs font-semibold px-3 py-1.5 rounded-full w-fit">
                        {completedSubjectsCount} of {subjectSections.length} subjects completed
                    </div>

                    <div className="flex flex-col gap-1.5 mt-1">
                        {subjectSections.map((sec, idx) => {
                            const isCurrent = currentSubjectIndex === idx;
                            let allAnswered = true;
                            for (let i = sec.startIndex; i <= sec.endIndex; i++) {
                                if (!(userAnswers[i] || "").trim()) {
                                    allAnswered = false;
                                    break;
                                }
                            }

                            return (
                                <button
                                    key={sec.subject}
                                    type="button"
                                    onClick={() => handleSelectSubject(idx)}
                                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${isCurrent
                                            ? "bg-neutral-100 text-neutral-900 shadow-2xs font-bold"
                                            : "hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900"
                                        }`}
                                >
                                    <span className="truncate pr-2">{sec.label}</span>
                                    <div
                                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${allAnswered
                                                ? "bg-[#10B981] text-white"
                                                : "border-2 border-neutral-300 text-transparent"
                                            }`}
                                    >
                                        {allAnswered ? "✓" : ""}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Center Column: Questions & Options Review */}
                <main className="flex-1 w-full bg-white border border-[#E2EAF4] rounded-2xl p-5 sm:p-7 shadow-xs flex flex-col gap-6 min-w-0">
                    {/* Attempted Status Header */}
                    <div>
                        <span className="text-xs sm:text-sm font-bold text-neutral-700 block mb-2.5">
                            {subjectAttemptedCount} of {currentSubjectQuestions.length} Attempted
                        </span>

                        {/* Question Number Badges Row matching the screenshot */}
                        <div className="flex flex-wrap items-center gap-2">
                            {currentSubjectQuestions.map((q, idx) => {
                                const globalIdx = currentSection.startIndex + idx;
                                const answered = (userAnswers[globalIdx] || "").trim().toUpperCase();
                                const correct = (q.correctAnswer || "D").trim().toUpperCase();
                                const qIsCorrect = Boolean(answered && answered === correct);
                                const isCurrent = globalIdx === currentQuestionIndex;

                                return (
                                    <button
                                        key={globalIdx}
                                        type="button"
                                        onClick={() => handleSelectQuestion(globalIdx)}
                                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center transition-all cursor-pointer ${qIsCorrect
                                                ? "border-2 border-[#10B981] text-[#10B981] bg-emerald-50/50 hover:bg-emerald-100/60"
                                                : "border-2 border-[#EF4444] text-[#EF4444] bg-red-50/40 hover:bg-red-100/50"
                                            } ${isCurrent
                                                ? "ring-2 ring-neutral-900 shadow-sm scale-105"
                                                : "hover:scale-102"
                                            }`}
                                        title={`Question ${idx + 1} (${qIsCorrect ? "Correct" : "Incorrect/Unattempted"})`}
                                    >
                                        {idx + 1}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Question Header Status line: Question X - Wrong / Correct */}
                    <div className="border-t border-neutral-100 pt-4">
                        <span
                            className={`text-sm sm:text-base font-bold ${isCorrect
                                    ? "text-[#10B981]"
                                    : "text-[#EF4444]"
                                }`}
                        >
                            Question {questionNumberInSubject} - {isCorrect ? "Correct" : isAttempted ? "Wrong" : "Wrong"}
                        </span>

                        {/* Question Prompt */}
                        {/<[a-z][\s\S]*>/i.test(activeQuestion?.prompt || "") ? (
                            <div
                                className="text-base sm:text-lg text-neutral-900 font-semibold leading-relaxed mt-2.5 mb-6"
                                dangerouslySetInnerHTML={{ __html: activeQuestion?.prompt || "" }}
                            />
                        ) : (
                            <p className="text-base sm:text-lg text-neutral-900 font-semibold leading-relaxed mt-2.5 mb-6">
                                {activeQuestion?.prompt}
                            </p>
                        )}

                        {/* Options List with Red (X) and Green (Checkmark) Badges matching Screenshot */}
                        <div className="flex flex-col gap-3 w-full max-w-2xl">
                            {activeQuestion?.options?.map((opt) => {
                                const isOptCorrect = opt.id === currentCorrectAnswer;
                                const isOptUserChoice = opt.id === currentUserAnswer;

                                return (
                                    <div
                                        key={opt.id}
                                        className={`w-full rounded-2xl p-4 flex items-center justify-between gap-4 border transition-all ${isOptCorrect
                                                ? "bg-emerald-50/70 border-emerald-300 shadow-2xs"
                                                : isOptUserChoice
                                                    ? "bg-red-50/70 border-red-300 shadow-2xs"
                                                    : "bg-white border-neutral-200"
                                            }`}
                                    >
                                        {/* Left: Radio circle + Option letter + Text */}
                                        <div className="flex items-center gap-3.5 flex-1 min-w-0">
                                            {/* Radio Circle */}
                                            <div
                                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${isOptCorrect
                                                        ? "border-[#10B981] bg-white"
                                                        : isOptUserChoice
                                                            ? "border-[#EF4444] bg-white"
                                                            : "border-neutral-300 bg-white"
                                                    }`}
                                            >
                                                {(isOptCorrect || isOptUserChoice) && (
                                                    <div
                                                        className={`w-2.5 h-2.5 rounded-full ${isOptCorrect ? "bg-[#10B981]" : "bg-[#EF4444]"
                                                            }`}
                                                    />
                                                )}
                                            </div>

                                            {/* Option letter */}
                                            <span className="font-bold text-sm text-neutral-800">
                                                {opt.id}
                                            </span>

                                            {/* Option text */}
                                            {/<[a-z][\s\S]*>/i.test(opt.text) ? (
                                                <span
                                                    className="text-sm font-medium text-neutral-900 leading-snug"
                                                    dangerouslySetInnerHTML={{ __html: opt.text }}
                                                />
                                            ) : (
                                                <span className="text-sm font-medium text-neutral-900 leading-snug">
                                                    {opt.text}
                                                </span>
                                            )}
                                        </div>

                                        {/* Right Indicator: Green Checkmark for correct option, Red X for wrong options */}
                                        <div className="shrink-0 flex items-center">
                                            {isOptCorrect ? (
                                                <div
                                                    className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center text-xs font-bold shadow-2xs"
                                                    title="Correct Option"
                                                    aria-label="Correct Option"
                                                >
                                                    <svg
                                                        width="12"
                                                        height="12"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="3.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                </div>
                                            ) : (
                                                <div
                                                    className="w-5 h-5 rounded-full bg-[#EF4444] text-white flex items-center justify-center text-xs font-bold shadow-2xs"
                                                    title={isOptUserChoice ? "Your choice (Incorrect)" : "Incorrect Option"}
                                                    aria-label="Incorrect Option"
                                                >
                                                    <svg
                                                        width="10"
                                                        height="10"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="3.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <line x1="18" y1="6" x2="6" y2="18" />
                                                        <line x1="6" y1="6" x2="18" y2="18" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Explanation / Solution Section (if provided by API) */}
                        {(activeQuestion?.essayInstructionTopic || activeQuestion?.passageContent) && (
                            <div className="mt-6 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 sm:p-5 text-xs sm:text-sm text-neutral-800">
                                <span className="font-bold text-[#15803D] block text-sm mb-1">
                                    Explanation / Solution:
                                </span>
                                {activeQuestion?.essayInstructionTopic && (
                                    <p className="leading-relaxed whitespace-pre-line text-neutral-800">
                                        {activeQuestion.essayInstructionTopic}
                                    </p>
                                )}
                                {activeQuestion?.passageContent && (
                                    <p className="leading-relaxed mt-2 text-neutral-700 italic">
                                        {activeQuestion.passageContent}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Question Pagination Controls */}
                    <div className="flex items-center justify-between border-t border-neutral-100 pt-5 mt-2">
                        <button
                            type="button"
                            onClick={handlePrevQuestion}
                            disabled={currentQuestionIndex === 0}
                            className="px-4 py-2 border border-neutral-300 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl text-xs sm:text-sm font-semibold text-neutral-700 transition-colors cursor-pointer"
                        >
                            ← Previous
                        </button>

                        <button
                            type="button"
                            onClick={handleNextQuestion}
                            disabled={
                                currentQuestionIndex === questions.length - 1 &&
                                currentSubjectIndex === subjectSections.length - 1
                            }
                            className="px-5 py-2 bg-primary-300 hover:bg-primary-250 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-xs"
                        >
                            Next →
                        </button>
                    </div>
                </main>

                {/* Right Column: Correct Option & Time Spent Cards */}
                <aside className="w-full lg:w-[260px] flex-shrink-0 flex flex-col gap-4">
                    {/* Correct Option Card matching the screenshot */}
                    <div className="w-full bg-white border border-[#E2EAF4] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-neutral-700 text-xs sm:text-sm font-semibold">
                            <div className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center text-xs font-bold">
                                <svg
                                    width="12"
                                    height="12"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <span>Correct Option</span>
                        </div>

                        <div className="text-4xl sm:text-5xl font-extrabold text-[#10B981] leading-none py-1">
                            {currentCorrectAnswer}
                        </div>
                    </div>

                    {/* Time Spent Card matching the screenshot */}
                    <div className="w-full bg-white border border-[#E2EAF4] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-neutral-700 text-xs sm:text-sm font-semibold">
                            <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">
                                <svg
                                    width="12"
                                    height="12"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <span>Time Spent</span>
                        </div>

                        <div className="text-base sm:text-lg font-bold text-neutral-900">
                            {formatTimeSpent(timeSpentSeconds)}
                        </div>
                    </div>

                    {/* User Choice Indicator for clarity */}
                    <div className="w-full bg-white border border-[#E2EAF4] rounded-2xl p-5 shadow-xs flex flex-col gap-2">
                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                            Your Attempt
                        </span>
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-neutral-800">
                                {isAttempted ? `Selected: Option ${currentUserAnswer}` : "Not Attempted"}
                            </span>
                            <span
                                className={`text-xs font-bold px-2 py-0.5 rounded-full ${isCorrect
                                        ? "bg-emerald-100 text-emerald-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                            >
                                {isCorrect ? "Correct" : "Wrong"}
                            </span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default function CorrectionsPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
                    <p className="text-neutral-500 font-medium">Loading corrections...</p>
                </div>
            }
        >
            <CorrectionsContent />
        </Suspense>
    );
}

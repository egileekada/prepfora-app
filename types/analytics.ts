import { Pagination } from "./pagination";

export interface IGlobalSubjectPerformance {
    subject: string;
    total_examinations: number;
    total_students: number;
    total_questions_attempted: number;
    total_correct: number;
    total_failed: number;
    accuracy_percentage: number;
    average_score_percentage: number;
}

export interface IExamTypeGlobalPerformance {
    exam_type: string;
    total_examinations: number;
    total_students: number;
    total_questions_attempted: number;
    total_correct: number;
    total_failed: number;
    overall_accuracy_percentage: number;
    subjects?: IGlobalSubjectPerformance[];
}

export interface IGlobalExamPerformanceResponse {
    jamb?: IExamTypeGlobalPerformance | null;
    neco?: IExamTypeGlobalPerformance | null;
}

export interface IGlobalExamPerformanceReturn {
    success: boolean;
    message: string;
    data?: IGlobalExamPerformanceResponse | null;
    pagination?: Pagination | null;
}

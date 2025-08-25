export enum QuestionType {
  SHORT_TEXT = 'SHORT_TEXT',
  TEXT = 'TEXT',
  MCQ = 'MCQ',
  PHOTO = 'PHOTO',
  DATE = 'DATE',
  NUMBER = 'NUMBER',
}

export interface McqOption {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  options?: McqOption[];
  placeholder?: string;
  description?: string;
}

export interface FormSectionConfig {
    id: string;
    title: string;
    questions: Question[];
}

export type FormValue = string | null;

export type FormData = Record<string, FormValue>;
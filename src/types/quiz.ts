export interface UserInfo {
  name: string;
  regNo: string;
  department: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timeTaken: number;
}

export interface QuizSession {
  sessionId: string;
  user: UserInfo;
  startedAt: string;
  finishedAt?: string;
  currentQuestionIndex: number;
  answers: QuizAnswer[];
  isCompleted: boolean;
}

export interface Submission {
  id: string;
  sessionId: string;
  name: string;
  regNo: string;
  department: string;
  startedAt: string;
  finishedAt: string;
  answers: QuizAnswer[];
  totalCorrect: number;
  totalQuestions: number;
  totalTime: number;
}

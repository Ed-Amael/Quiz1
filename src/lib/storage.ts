import { QuizSession, Submission } from "@/types/quiz";

const SESSION_KEY = "msc_quiz_session";
const SUBMISSIONS_KEY = "msc_quiz_submissions";

export function saveSession(session: QuizSession): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error("Failed to save session:", error);
  }
}

export function getSession(): QuizSession | null {
  try {
    const data = sessionStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Failed to get session:", error);
    return null;
  }
}

export function clearSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error("Failed to clear session:", error);
  }
}

export function saveSubmission(submission: Submission): void {
  try {
    const existing = getSubmissions();
    existing.push(submission);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(existing));
  } catch (error) {
    console.error("Failed to save submission:", error);
  }
}

export function getSubmissions(): Submission[] {
  try {
    const data = localStorage.getItem(SUBMISSIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to get submissions:", error);
    return [];
  }
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateSubmissionId(): string {
  return `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

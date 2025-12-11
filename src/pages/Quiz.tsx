import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Timer } from "@/components/Timer";
import { CodeBlock } from "@/components/CodeBlock";
import { QuizOption } from "@/components/QuizOption";
import { ProgressBar } from "@/components/ProgressBar";
import { Watermark } from "@/components/Watermark";
import { useAntiCheat } from "@/hooks/useAntiCheat";
import { getSession, saveSession, saveSubmission, clearSession, generateSubmissionId } from "@/lib/storage";
import { QuizAnswer, QuizSession, Submission } from "@/types/quiz";
import { Question } from "@/data/questions";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const QUESTION_TIME = 60; // seconds

const Quiz: React.FC = () => {
  const navigate = useNavigate();
  useAntiCheat();

  const [session, setSession] = useState<(QuizSession & { questions: Question[]; correctAnswers: [string, number][] }) | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    const storedSession = getSession();
    if (!storedSession || storedSession.isCompleted) {
      navigate("/");
      return;
    }
    setSession(storedSession as any);
    setQuestionStartTime(Date.now());
  }, [navigate]);

  const currentQuestion = session?.questions?.[session.currentQuestionIndex];
  const correctAnswersMap = session ? new Map(session.correctAnswers) : new Map();

  const handleSubmitAnswer = useCallback((timedOut = false) => {
    if (!session || !currentQuestion || isSubmitting) return;
    
    setIsSubmitting(true);
    
    const timeTaken = Math.round((Date.now() - questionStartTime) / 1000);
    const correctIndex = correctAnswersMap.get(currentQuestion.id) ?? currentQuestion.correctIndex;
    const isCorrect = selectedOption === correctIndex;

    const answer: QuizAnswer = {
      questionId: currentQuestion.id,
      selectedOption: selectedOption ?? -1,
      isCorrect,
      timeTaken: timedOut ? QUESTION_TIME : Math.min(timeTaken, QUESTION_TIME),
    };

    const newAnswers = [...session.answers, answer];
    const isLastQuestion = session.currentQuestionIndex === session.questions.length - 1;

    if (isLastQuestion) {
      // Complete the quiz
      const finishedAt = new Date().toISOString();
      const totalCorrect = newAnswers.filter(a => a.isCorrect).length;
      const totalTime = newAnswers.reduce((sum, a) => sum + a.timeTaken, 0);

      const submission: Submission = {
        id: generateSubmissionId(),
        sessionId: session.sessionId,
        name: session.user.name,
        regNo: session.user.regNo,
        department: session.user.department,
        startedAt: session.startedAt,
        finishedAt,
        answers: newAnswers,
        totalCorrect,
        totalQuestions: session.questions.length,
        totalTime,
      };

      saveSubmission(submission);
      
      const completedSession = {
        ...session,
        answers: newAnswers,
        finishedAt,
        isCompleted: true,
      };
      saveSession(completedSession);
      
      toast({
        title: "Quiz Completed!",
        description: `You scored ${totalCorrect}/${session.questions.length}`,
      });
      
      navigate("/summary");
    } else {
      // Move to next question
      const updatedSession = {
        ...session,
        currentQuestionIndex: session.currentQuestionIndex + 1,
        answers: newAnswers,
      };
      
      setSession(updatedSession as any);
      saveSession(updatedSession);
      setSelectedOption(null);
      setQuestionStartTime(Date.now());
      setTimerKey(prev => prev + 1);
      setIsSubmitting(false);
      
      if (timedOut) {
        toast({
          title: "Time's up!",
          description: "Moving to the next question.",
          variant: "destructive",
        });
      }
    }
  }, [session, currentQuestion, selectedOption, questionStartTime, isSubmitting, correctAnswersMap, navigate]);

  const handleTimeout = useCallback(() => {
    handleSubmitAnswer(true);
  }, [handleSubmitAnswer]);

  if (!session || !currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground font-mono">Loading quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 relative">
      <Watermark />
      
      {/* Scan lines effect */}
      <div className="fixed inset-0 scan-line opacity-30 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold terminal-text font-mono">MSC Quiz</h1>
            <p className="text-sm text-muted-foreground font-mono">
              {session.user.name} • {session.user.regNo}
            </p>
          </div>
          <Timer
            key={timerKey}
            duration={QUESTION_TIME}
            onTimeout={handleTimeout}
            isActive={!isSubmitting}
          />
        </div>

        {/* Progress */}
        <div className="mb-6">
          <ProgressBar
            current={session.currentQuestionIndex + 1}
            total={session.questions.length}
            answers={session.answers}
          />
        </div>

        {/* Question Card */}
        <Card className="border-border bg-card/80 backdrop-blur-sm glow-border animate-fade-in">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono mb-2">
              <AlertTriangle className="w-4 h-4 text-terminal-amber" />
              <span>{currentQuestion.language} Bug Hunt</span>
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              {currentQuestion.question}
            </h2>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Code Block */}
            <CodeBlock
              code={currentQuestion.code}
              language={currentQuestion.language}
            />

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <QuizOption
                  key={index}
                  option={option}
                  index={index}
                  isSelected={selectedOption === index}
                  isDisabled={isSubmitting}
                  onSelect={() => setSelectedOption(index)}
                />
              ))}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                onClick={() => handleSubmitAnswer(false)}
                disabled={selectedOption === null || isSubmitting}
                className="w-full h-12 text-lg font-mono bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full" />
                    Processing...
                  </span>
                ) : session.currentQuestionIndex === session.questions.length - 1 ? (
                  "Finish Quiz"
                ) : (
                  <span className="flex items-center gap-2">
                    Next Question
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Warning Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground/50 font-mono">
            ⚠️ Do not refresh or leave this page. No going back to previous questions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Quiz;

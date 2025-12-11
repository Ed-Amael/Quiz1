import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession, clearSession } from "@/lib/storage";
import { QuizSession, QuizAnswer } from "@/types/quiz";
import { Question } from "@/data/questions";
import { CheckCircle2, XCircle, Clock, Trophy, RotateCcw, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const Summary: React.FC = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<(QuizSession & { questions: Question[] }) | null>(null);

  useEffect(() => {
    const storedSession = getSession();
    if (!storedSession || !storedSession.isCompleted) {
      navigate("/");
      return;
    }
    setSession(storedSession as any);
  }, [navigate]);

  const handleRetry = () => {
    clearSession();
    navigate("/");
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const totalCorrect = session.answers.filter(a => a.isCorrect).length;
  const totalQuestions = session.questions.length;
  const percentage = Math.round((totalCorrect / totalQuestions) * 100);
  const totalTime = session.answers.reduce((sum, a) => sum + a.timeTaken, 0);
  const avgTime = Math.round(totalTime / totalQuestions);

  const getGrade = () => {
    if (percentage >= 90) return { grade: "A+", color: "text-primary", message: "Outstanding!" };
    if (percentage >= 80) return { grade: "A", color: "text-primary", message: "Excellent!" };
    if (percentage >= 70) return { grade: "B", color: "text-terminal-amber", message: "Good job!" };
    if (percentage >= 60) return { grade: "C", color: "text-terminal-amber", message: "Not bad!" };
    if (percentage >= 50) return { grade: "D", color: "text-destructive", message: "Keep practicing!" };
    return { grade: "F", color: "text-destructive", message: "Try again!" };
  };

  const gradeInfo = getGrade();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <Trophy className={cn("w-16 h-16 mx-auto mb-4", gradeInfo.color)} />
          <h1 className="text-4xl font-bold terminal-text mb-2">Quiz Complete!</h1>
          <p className="text-muted-foreground font-mono">
            {session.user.name} • {session.user.regNo}
          </p>
        </div>

        {/* Score Card */}
        <Card className="border-primary/20 glow-border bg-card/80 backdrop-blur-sm mb-8 animate-scale-in">
          <CardContent className="pt-8 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className={cn("text-5xl font-bold font-mono mb-2", gradeInfo.color)}>
                  {gradeInfo.grade}
                </div>
                <p className="text-muted-foreground text-sm">{gradeInfo.message}</p>
              </div>
              <div>
                <div className="text-4xl font-bold font-mono text-foreground mb-2">
                  {totalCorrect}/{totalQuestions}
                </div>
                <p className="text-muted-foreground text-sm">Correct Answers</p>
              </div>
              <div>
                <div className="text-4xl font-bold font-mono text-primary mb-2">
                  {percentage}%
                </div>
                <p className="text-muted-foreground text-sm">Score</p>
              </div>
              <div>
                <div className="text-4xl font-bold font-mono text-terminal-amber mb-2">
                  {avgTime}s
                </div>
                <p className="text-muted-foreground text-sm">Avg. Time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Question Breakdown */}
        <Card className="border-border bg-card/80 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="font-mono text-lg">Question Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {session.questions.map((question, index) => {
                const answer = session.answers[index];
                return (
                  <div
                    key={question.id}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-lg border transition-all",
                      "animate-slide-in",
                      answer?.isCorrect 
                        ? "border-primary/30 bg-primary/5" 
                        : "border-destructive/30 bg-destructive/5"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      {answer?.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      ) : (
                        <XCircle className="w-6 h-6 text-destructive" />
                      )}
                      <div>
                        <p className="font-medium text-foreground">Question {index + 1}</p>
                        <p className="text-sm text-muted-foreground font-mono">
                          {question.language}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono text-sm">{answer?.timeTaken || 0}s</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleRetry}
            className="h-12 px-8 font-mono bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="h-12 px-8 font-mono border-border hover:bg-secondary"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Summary;

import React from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle, XCircle } from "lucide-react";

interface ProgressBarProps {
  current: number;
  total: number;
  answers?: Array<{ isCorrect: boolean } | null>;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, answers = [] }) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-sm text-muted-foreground">
          Question <span className="text-primary font-bold">{current}</span> of {total}
        </span>
        <span className="font-mono text-sm text-muted-foreground">
          {Math.round((current / total) * 100)}% complete
        </span>
      </div>
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => {
          const answer = answers[i];
          const isCurrent = i === current - 1;
          const isPast = i < current - 1;
          
          return (
            <div
              key={i}
              className={cn(
                "flex-1 h-2 rounded-full transition-all duration-300",
                isCurrent && "bg-primary animate-pulse-glow",
                isPast && answer?.isCorrect && "bg-primary",
                isPast && answer && !answer.isCorrect && "bg-destructive",
                !isCurrent && !isPast && "bg-secondary"
              )}
            />
          );
        })}
      </div>
    </div>
  );
};

import React from "react";
import { cn } from "@/lib/utils";

interface QuizOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  isDisabled: boolean;
  onSelect: () => void;
  showResult?: boolean;
  isCorrect?: boolean;
}

const optionLabels = ["A", "B", "C", "D"];

export const QuizOption: React.FC<QuizOptionProps> = ({
  option,
  index,
  isSelected,
  isDisabled,
  onSelect,
  showResult,
  isCorrect,
}) => {
  const getResultStyles = () => {
    if (!showResult) return "";
    if (isCorrect) return "border-primary bg-primary/10";
    if (isSelected && !isCorrect) return "border-destructive bg-destructive/10";
    return "opacity-50";
  };

  return (
    <button
      onClick={onSelect}
      disabled={isDisabled}
      className={cn(
        "w-full p-4 rounded-lg border-2 text-left transition-all duration-200 no-select group",
        "hover:border-primary/50 hover:bg-secondary/50",
        isSelected && !showResult && "border-primary bg-primary/10",
        !isSelected && !showResult && "border-border bg-card",
        showResult && getResultStyles(),
        isDisabled && !showResult && "cursor-not-allowed opacity-50"
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center font-mono font-bold text-sm transition-colors",
            isSelected && !showResult && "bg-primary text-primary-foreground",
            !isSelected && !showResult && "bg-secondary text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary",
            showResult && isCorrect && "bg-primary text-primary-foreground",
            showResult && isSelected && !isCorrect && "bg-destructive text-destructive-foreground"
          )}
        >
          {optionLabels[index]}
        </span>
        <span className="flex-1 text-foreground/90 leading-relaxed">{option}</span>
      </div>
    </button>
  );
};

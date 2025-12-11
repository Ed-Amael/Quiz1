import React, { useEffect, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface TimerProps {
  duration: number;
  onTimeout: () => void;
  isActive: boolean;
  onTick?: (remaining: number) => void;
}

export const Timer: React.FC<TimerProps> = ({ 
  duration, 
  onTimeout, 
  isActive,
  onTick 
}) => {
  const [remaining, setRemaining] = useState(duration);

  useEffect(() => {
    setRemaining(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1;
        onTick?.(next);
        if (next <= 0) {
          clearInterval(interval);
          onTimeout();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onTimeout, onTick]);

  const percentage = (remaining / duration) * 100;
  const isLow = remaining <= 10;
  const isCritical = remaining <= 5;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-48 h-3 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn(
            "absolute inset-y-0 left-0 transition-all duration-1000 rounded-full",
            isCritical 
              ? "bg-destructive animate-pulse" 
              : isLow 
                ? "bg-terminal-amber" 
                : "bg-primary"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span
        className={cn(
          "font-mono text-lg font-bold min-w-[60px] text-right transition-colors",
          isCritical 
            ? "text-destructive animate-pulse" 
            : isLow 
              ? "text-terminal-amber" 
              : "text-primary"
        )}
      >
        {remaining}s
      </span>
    </div>
  );
};

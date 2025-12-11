import React from "react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language: string;
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, className }) => {
  const lines = code.split("\n");

  return (
    <div className={cn("rounded-lg overflow-hidden border border-code-border glow-border", className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-terminal-amber/80" />
          <div className="w-3 h-3 rounded-full bg-primary/80" />
        </div>
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          {language}
        </span>
      </div>
      <div className="code-block no-select">
        <pre className="text-sm leading-relaxed">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="w-8 text-right pr-4 text-muted-foreground/50 select-none">
                {i + 1}
              </span>
              <code className="text-foreground">{line || " "}</code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};

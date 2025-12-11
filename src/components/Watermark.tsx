import React from "react";

export const Watermark: React.FC = () => {
  const watermarks = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {watermarks.map((i) => (
        <div
          key={i}
          className="watermark absolute text-foreground/[0.03] font-mono text-lg whitespace-nowrap"
          style={{
            top: `${(i * 15) % 100}%`,
            left: `${(i * 23) % 100}%`,
            transform: `rotate(-45deg) translateX(${(i % 3) * 50}px)`,
          }}
        >
          Do not copy — MSC Quiz
        </div>
      ))}
    </div>
  );
};

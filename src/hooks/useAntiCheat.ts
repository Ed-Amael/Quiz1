import { useEffect } from "react";

export function useAntiCheat() {
  useEffect(() => {
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Disable keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + C, S, U, P
      if ((e.ctrlKey || e.metaKey) && ['c', 's', 'u', 'p', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        return false;
      }
      // F12, PrintScreen
      if (e.key === 'F12' || e.key === 'PrintScreen') {
        e.preventDefault();
        return false;
      }
    };

    // Detect visibility change (tab switching)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        console.warn("Tab switch detected during quiz");
      }
    };

    // Prevent text selection
    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest('.code-block') || target.closest('.quiz-option')) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("selectstart", handleSelectStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("selectstart", handleSelectStart);
    };
  }, []);
}

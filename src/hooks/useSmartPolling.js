import { useEffect, useRef } from "react";

/**
 * Smart Polling hook (replaces Socket.IO):
 * Polls only while enabled and page is visible; backs off when tab is backgrounded.
 */
export function useSmartPolling(callback, { enabled = true, intervalMs = 10000 } = {}) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return undefined;

    let timerId = null;

    const tick = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        await savedCallback.current();
      } catch {
        // Ignore transient poll errors; next interval retries cleanly
      }
    };

    const schedule = () => {
      timerId = window.setInterval(tick, intervalMs);
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        tick();
      }
    };

    schedule();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (timerId) window.clearInterval(timerId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [enabled, intervalMs]);
}

import { useEffect, useState } from "react";

let lockCount = 0;
const listeners = new Set<(open: boolean) => void>();

function notify() {
  const isOpen = lockCount > 0;
  if (typeof document !== "undefined") {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }
  for (const listener of listeners) {
    listener(isOpen);
  }
}

/**
 * Reference-counted body scroll lock and global open-modal tracker.
 * Ensures stacked or nested modals hide floating controls and pause Lenis reliably.
 */
export function acquireModalLock(): () => void {
  lockCount += 1;
  notify();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    notify();
  };
}

export function useAnyModalOpen(): boolean {
  const [open, setOpen] = useState(() => lockCount > 0);

  useEffect(() => {
    setOpen(lockCount > 0);
    listeners.add(setOpen);
    return () => {
      listeners.delete(setOpen);
    };
  }, []);

  return open;
}

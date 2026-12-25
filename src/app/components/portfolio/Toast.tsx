import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

type ToastKind = "success" | "error";

interface ToastItem {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
}

type Listener = (items: ToastItem[]) => void;

let seq = 1;
let queue: ToastItem[] = [];
const listeners = new Set<Listener>();

function emit() {
  for (const fn of listeners) fn([...queue]);
}

function addToast(kind: ToastKind, title: string, opts?: { description?: string }) {
  const id = seq++;
  queue = [...queue, { id, kind, title, description: opts?.description }];
  emit();
  window.setTimeout(() => {
    queue = queue.filter((t) => t.id !== id);
    emit();
  }, 3600);
}

export const toast = {
  success: (title: string, opts?: { description?: string }) => addToast("success", title, opts),
  error: (title: string, opts?: { description?: string }) => addToast("error", title, opts),
};

export function ToastViewport() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    listeners.add(setItems);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-3 sm:inset-x-auto sm:bottom-5 sm:right-5 z-[110] flex flex-col gap-2 sm:max-w-xs sm:w-full pointer-events-none"
      aria-live="polite"
      role="status"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-border-strong shadow-xl text-left"
        >
          {item.kind === "success" ? (
            <CheckCircle2 size={16} className="text-accent-emerald shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle size={16} className="text-destructive shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-foreground">{item.title}</p>
            {item.description && (
              <p className="text-[11px] font-mono text-ink-muted truncate mt-0.5">{item.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              queue = queue.filter((t) => t.id !== item.id);
              emit();
            }}
            className="text-ink-muted hover:text-foreground cursor-pointer w-9 h-9 -mr-1 -mt-1 rounded-lg flex items-center justify-center shrink-0"
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

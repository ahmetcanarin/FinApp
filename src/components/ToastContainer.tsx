import { CheckCircle2, Info, Trash2 } from 'lucide-react';
import type { ToastMessage } from '../types/finance';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >
          {toast.variant === 'success' && (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          )}
          {toast.variant === 'danger' && (
            <Trash2 className="h-4 w-4 text-rose-400" aria-hidden="true" />
          )}
          {toast.variant === 'info' && (
            <Info className="h-4 w-4 text-sky-400" aria-hidden="true" />
          )}
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  );
}

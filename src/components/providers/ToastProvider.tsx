"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

type ToastOptions = {
  variant: "success" | "error" | "info";
  message: string;
  title?: string;
};

type Toast = ToastOptions & { id: number };
type ShowToast = (options: ToastOptions) => void;

const ToastContext = createContext<ShowToast | null>(null);

const toastStyles = {
  success: "border-s-fertile",
  error: "border-s-period",
  info: "border-s-accent",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [announcement, setAnnouncement] = useState<Toast | null>(null);
  const nextId = useRef(0);

  const showToast = useCallback<ShowToast>((options) => {
    const toast = { ...options, id: ++nextId.current };
    setToasts((current) => [
      ...current.filter(
        (item) => item.variant !== toast.variant || item.message !== toast.message || item.title !== toast.title,
      ),
      toast,
    ]);
    setAnnouncement(toast);
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
    setAnnouncement((current) => current?.id === id ? null : current);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div role="status" aria-atomic="true" className="sr-only">
        {announcement && announcement.variant !== "error" ? (
          <span key={announcement.id}>{announcement.title} {announcement.message}</span>
        ) : null}
      </div>
      <div role="alert" aria-atomic="true" className="sr-only">
        {announcement?.variant === "error" ? (
          <span key={announcement.id}>{announcement.title} {announcement.message}</span>
        ) : null}
      </div>
      {toasts.length > 0 ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 px-4 md:bottom-10">
          <div aria-hidden="true" className="absolute inset-x-0 -inset-y-1/2 bg-surface/30 backdrop-blur-md" />
          <div className="relative mx-auto flex max-h-[50dvh] max-w-sm flex-col gap-2 overflow-y-auto">
            {toasts.map((toast) => <ToastCard key={toast.id} toast={toast} dismiss={dismiss} />)}
          </div>
        </div>
      ) : null}
    </ToastContext.Provider>
  );
}

function ToastCard({ toast, dismiss }: { toast: Toast; dismiss: (id: number) => void }) {
  const { t } = useTranslation();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || toast.variant !== "success") return;
    const timer = window.setTimeout(() => dismiss(toast.id), 6000);
    return () => window.clearTimeout(timer);
  }, [dismiss, paused, toast.id, toast.variant]);

  return (
    <div
      className={`pointer-events-auto flex shrink-0 items-center gap-3 rounded-2xl border border-s-4 border-line bg-surface px-4 py-2 text-foreground shadow-sm ${toastStyles[toast.variant]}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={(event) => setPaused(event.currentTarget.contains(document.activeElement))}
      onFocus={() => setPaused(true)}
      onBlur={(event) => setPaused(event.currentTarget.matches(":hover"))}
    >
      <div className="min-w-0 flex-1 wrap-break-word">
        {toast.title ? <p className="font-semibold">{toast.title}</p> : null}
        <p>{toast.message}</p>
      </div>
      <button
        type="button"
        className="grid size-10 shrink-0 place-items-center rounded-full text-xl hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-accent"
        aria-label={t("common.dismissNotification")}
        onClick={() => dismiss(toast.id)}
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}

export function useToast() {
  const showToast = useContext(ToastContext);
  if (!showToast) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return showToast;
}

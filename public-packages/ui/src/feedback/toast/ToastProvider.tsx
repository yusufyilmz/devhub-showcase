"use client";

import { type ReactNode, useMemo, useState } from "react";

import { ToastContext, type ToastContextProps, type ToastType } from "./toast-context";

/**
 * Holds the current notification and the show/close actions. It draws nothing:
 * place a viewport (for example `ToastViewport`) inside it.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastContextProps["toast"]>({
    message: "",
    open: false,
    severity: "success",
  });

  // The actions must keep their identity across notification changes: request hooks list
  // them as effect dependencies, so a new callback per notification loops forever.
  const actions = useMemo(() => {
    const show = (severity: ToastType) => (message: string) =>
      setToast({ message, open: true, severity });
    return {
      close: () => setToast((prev) => ({ ...prev, open: false })),
      showError: show("error"),
      showInfo: show("info"),
      showSuccess: show("success"),
      showWarning: show("warning"),
    };
  }, []);

  const value = useMemo<ToastContextProps>(() => ({ ...actions, toast: toast }), [actions, toast]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

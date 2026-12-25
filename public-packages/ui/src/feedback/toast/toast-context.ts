"use client";

import { createContext, useContext } from "react";

export interface ToastContextProps {
  close: () => void;
  showError: (message: string) => void;
  showInfo: (message: string) => void;
  showSuccess: (message: string) => void;
  showWarning: (message: string) => void;
  toast: {
    message: string;
    open: boolean;
    severity: ToastType;
  };
}

export type ToastType = "success" | "error" | "warning" | "info";

export const ToastContext = createContext<ToastContextProps | undefined>(undefined);

export const useToast = (): ToastContextProps => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

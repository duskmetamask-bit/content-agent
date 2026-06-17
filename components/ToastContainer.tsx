"use client";

import { ReactNode, useEffect, useState } from "react";
import { X } from "lucide-react";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

let toastListeners: ((toasts: Toast[]) => void)[] = [];
let toasts: Toast[] = [];

function emitChange() {
  toastListeners.forEach((listener) => listener([...toasts]));
}

export function toast(message: string, type: Toast["type"] = "info") {
  const id = Math.random().toString(36).slice(2);
  toasts = [...toasts, { id, message, type }];
  emitChange();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emitChange();
  }, 4000);
}

const typeStyles = {
  success: "bg-semantic-success/20 border-semantic-success/40 text-semantic-success",
  error: "bg-red-500/20 border-red-500/40 text-red-400",
  info: "bg-accent/20 border-accent/40 text-accent-hover",
};

export default function ToastContainer() {
  const [visible, setVisible] = useState<Toast[]>([]);

  useEffect(() => {
    const listener = (newToasts: Toast[]) => setVisible(newToasts);
    toastListeners.push(listener);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener);
    };
  }, []);

  if (visible.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {visible.map((t) => (
        <div
          key={t.id}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-lg border backdrop-blur-sm
            animate-fade-slide-in text-body-sm font-medium shadow-lift
            ${typeStyles[t.type]}
          `}
        >
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

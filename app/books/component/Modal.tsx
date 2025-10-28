"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  titleId?: string;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  showCloseButton?: boolean;
  children: React.ReactNode;
};

export default function Modal({
  open,
  onClose,
  titleId,
  initialFocusRef,
  showCloseButton = true,
  children,
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const internalCloseBtnRef = useRef<HTMLButtonElement>(null);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Trap focus with Tab
      if (e.key === "Tab") {
        const root = contentRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll<HTMLElement>(
          'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock scroll
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  // Initial focus (close button fallback)
  useLayoutEffect(() => {
    if (!open) return;
    const target =
      initialFocusRef?.current ?? internalCloseBtnRef.current ?? contentRef.current;
    target?.focus?.();
  }, [open, initialFocusRef]);

  if (!open) return null;

  // Click outside to close (check target === overlay)
  const onOverlayMouseDown: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return createPortal(
    <div
      ref={overlayRef}
      onMouseDown={onOverlayMouseDown}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      aria-hidden={false}
    >
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        // chặn nổi bọt đề phòng
        onMouseDown={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-[min(92vw,720px)] overflow-hidden rounded-2xl border bg-white shadow-xl outline-none"
      >
        {/* {showCloseButton && (
          <button
            ref={internalCloseBtnRef}
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute right-3 top-8 rounded-md border px-2 py-1 text-sm text-stone-700 hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-300"
          >
            ✕
          </button>
        )} */}
        {children}
      </div>
    </div>,
    document.body
  );
}

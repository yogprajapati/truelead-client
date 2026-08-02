"use client";

import type { HTMLAttributes, MouseEvent, ReactNode } from "react";

interface ModalProps extends Omit<HTMLAttributes<HTMLDivElement>, "className" | "onClick"> {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Tailwind max-w-* class for the panel, e.g. "max-w-xl" (default) or "max-w-3xl". */
  maxWidth?: string;
  /** Tailwind z-* class for the backdrop, when a modal must stack above another. */
  zIndexClassName?: string;
  className?: string;
}

// Replaces the near-identical backdrop+panel shell hand-duplicated in
// UploadPreviewDialog and SendConfirmationDialog (only the z-index and
// max-width differed between them) — also adds backdrop-click-to-close,
// which neither had before.
export default function Modal({
  open,
  onClose,
  children,
  maxWidth = "max-w-xl",
  zIndexClassName = "z-50",
  className = "",
  ...rest
}: ModalProps) {
  if (!open) return null;

  const stopPropagation = (e: MouseEvent<HTMLDivElement>) => e.stopPropagation();

  return (
    <div
      className={`fixed inset-0 ${zIndexClassName} flex items-center justify-center bg-foreground/40 p-4`}
      onClick={onClose}
    >
      <div
        className={`flex max-h-[85vh] w-full ${maxWidth} flex-col gap-4 overflow-auto rounded-DEFAULT border border-border bg-background p-6 shadow-lg ${className}`.trim()}
        onClick={stopPropagation}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
}

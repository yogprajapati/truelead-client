"use client";

import { useRef } from "react";

interface UploadBatchButtonProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

// Plain trigger + hidden file input — all preview/upload orchestration
// lives in the parent page, since it needs to share state with the
// preview dialog this button's selection eventually opens.
export default function UploadBatchButton({ onFileSelected, disabled }: UploadBatchButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        className="w-full shrink-0 whitespace-nowrap rounded-DEFAULT bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        Upload Leads
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = ""; // allow re-selecting the same file next time
          if (file) onFileSelected(file);
        }}
      />
    </>
  );
}

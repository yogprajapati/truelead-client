"use client";

import { useState, type ClipboardEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface PasswordInputProps {
  id: string;
  registration: UseFormRegisterReturn;
  autoComplete?: string;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
  // Prevents copying the value out of this field.
  blockCopy?: boolean;
  // Prevents pasting into this field — used on "confirm password" so it
  // can't just be copy-pasted from the first field; the user has to
  // actually type it again.
  blockPaste?: boolean;
}

export default function PasswordInput({
  id,
  registration,
  autoComplete,
  ariaInvalid,
  ariaDescribedBy,
  blockCopy = false,
  blockPaste = false,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  const preventClipboardEvent = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
  };

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onCopy={blockCopy ? preventClipboardEvent : undefined}
        onCut={blockCopy ? preventClipboardEvent : undefined}
        onPaste={blockPaste ? preventClipboardEvent : undefined}
        className="w-full rounded-DEFAULT border border-border bg-background px-3 py-2.5 pr-10 text-sm text-foreground outline-none focus:border-primary"
        {...registration}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex items-center px-3 text-foreground/50 transition-colors hover:text-foreground"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

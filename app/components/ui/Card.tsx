import type { ReactNode } from "react";

interface CardProps {
  className?: string;
  children: ReactNode;
}

// Replaces the `rounded-DEFAULT border border-border bg-background` shell
// hand-copied across ~20 files — padding stays caller-controlled via
// className since it varies too much per use case to bake in.
export default function Card({ className = "", children }: CardProps) {
  return <div className={`rounded-DEFAULT border border-border bg-background ${className}`.trim()}>{children}</div>;
}

import type { ElementType, ReactNode } from "react";

const SIZE_CLASSES = {
  sm: "max-w-4xl",
  lg: "max-w-6xl",
} as const;

interface ContainerProps {
  as?: ElementType;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
  children: ReactNode;
}

// Replaces the copy-pasted `mx-auto max-w-6xl px-6` pattern used across
// every landing section and the header/footer — centralizes the
// horizontal-centering/width/padding concern so it scales down properly on
// narrow phones (the old static px-6 didn't) instead of being repeated
// (and occasionally silently diverging, e.g. FinalCta's max-w-4xl) per file.
export default function Container({ as: Tag = "div", size = "lg", className = "", children, ...rest }: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${SIZE_CLASSES[size]} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

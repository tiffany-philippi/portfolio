import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export function Tag({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-button border border-primary-200 bg-primary-50 px-2.5 py-1 font-mono text-xs text-text-muted",
        className,
      )}
      {...props}
    />
  );
}

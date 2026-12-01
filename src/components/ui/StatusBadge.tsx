import type { ProjectStatus } from "@/sanity/types";
import { cn } from "@/lib/cn";

// Keys match the "status" field in the Sanity project schema
const statusConfig: Record<ProjectStatus, { label: string; className: string }> = {
  live: { label: "Live", className: "bg-success" },
  "in-design": { label: "In design", className: "bg-warning" },
  "in-progress": { label: "In progress", className: "bg-primary-100" },
};

type StatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

// The label is always shown so status is not conveyed by color alone.
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-medium text-primary-900",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}

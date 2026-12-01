import { cn } from "@/lib/cn";

type SectionTitleProps = {
  children: React.ReactNode;
  /** Use the same value in the section's aria-labelledby. */
  id: string;
  /** Small mono subtitle above the title. */
  eyebrow?: string;
  as?: "h2" | "h3";
  className?: string;
};

export function SectionTitle({
  children,
  id,
  eyebrow,
  as: Heading = "h2",
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {eyebrow && (
        <p className="font-mono text-sm uppercase tracking-wider text-primary-500">
          {eyebrow}
        </p>
      )}
      <Heading id={id} className="text-3xl font-semibold text-primary-900 md:text-4xl">
        {children}
      </Heading>
    </div>
  );
}

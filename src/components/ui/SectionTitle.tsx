import { cn } from "@/lib/cn";

type SectionTitleProps = {
  children: React.ReactNode;
  /** Use the same value in the section's aria-labelledby. */
  id: string;
  as?: "h2" | "h3";
  className?: string;
};

export function SectionTitle({
  children,
  id,
  as: Heading = "h2",
  className,
}: SectionTitleProps) {
  return (
    <Heading
      id={id}
      className={cn(
        "font-sans text-3xl leading-[1.08] tracking-tight text-primary-900 md:text-5xl",
        className,
      )}
    >
      {children}
    </Heading>
  );
}
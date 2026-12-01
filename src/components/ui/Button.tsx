import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-button px-5 py-3 font-mono text-sm font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-primary-500 text-white hover:bg-primary-700",
  outline:
    "border border-primary-500 text-primary-500 hover:bg-primary-50",
};

type CommonProps = { variant?: Variant };

// Renders <a> when href is set (navigation), otherwise <button> (action).
type ButtonAsLink = CommonProps & ComponentPropsWithoutRef<"a"> & { href: string };
type ButtonAsButton = CommonProps & ComponentPropsWithoutRef<"button"> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const { variant = "primary", className, ...rest } = props;
  const classes = cn(base, variants[variant], className);

  if (rest.href !== undefined) {
    return <a className={classes} {...(rest as ComponentPropsWithoutRef<"a">)} />;
  }

  const { type = "button", ...buttonProps } = rest as ComponentPropsWithoutRef<"button">;
  return <button type={type} className={classes} {...buttonProps} />;
}

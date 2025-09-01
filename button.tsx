import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  asChild?: boolean;
}

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm transition";
  const variants = {
    default: "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100",
    outline: "border border-black/10 dark:border-white/10 bg-transparent hover:bg-white/60 dark:hover:bg-white/10",
    ghost: "bg-transparent hover:bg-black/5 dark:hover:bg-white/10"
  } as const;
  return <button className={cn(base, variants[variant], className)} {...props} />;
}

import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  href?: string;
} & Omit<ComponentProps<"button">, "className" | "children">;

const variantClasses: Record<ButtonVariant, string> = {
  primary: cn(
    "bg-primary text-on-primary hover:bg-primary-dark",
    "shadow-[0_4px_0_0_#1D3D2C,0_8px_18px_rgba(49,93,70,0.25)]",
    "transition-all duration-300 ease-out",
    "hover:-translate-y-1",
    "hover:shadow-[0_6px_0_0_#1D3D2C,0_12px_24px_rgba(49,93,70,0.30)]",
    "active:translate-y-0 active:shadow-sm",
  ),

  secondary: "bg-secondary text-on-primary hover:bg-primary",

  outline: "border border-primary text-primary hover:bg-primary hover:text-on-primary",

  "outline-light":
    "border border-white/80 text-white hover:border-primary hover:bg-primary hover:text-on-primary",

  ghost: "text-primary hover:bg-primary/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-widest uppercase transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  ...props
}: ButtonProps) {
  const classes = buttonClasses({ variant, size, className });

  if (href) {
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

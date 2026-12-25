import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "./Magnetic";

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
  magneticStrength?: number;
  wrapperClassName?: string;
}

/**
 * Reusable accessible button with 44px+ mobile touch target, desktop magnetic
 * spring attraction, and calibrated press feedback.
 */
export function AnimatedButton({
  children,
  variant = "primary",
  magneticStrength = 0.22,
  className = "",
  wrapperClassName = "",
  type = "button",
  ...rest
}: AnimatedButtonProps) {
  const baseClass = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <Magnetic strength={magneticStrength} className={wrapperClassName}>
      <button type={type} className={`${baseClass} ${className}`.trim()} {...rest}>
        {children}
      </button>
    </Magnetic>
  );
}

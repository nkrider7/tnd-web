"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { forwardRef } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-charcoal text-canvas hover:bg-charcoal-hover border border-charcoal",
  outline:
    "bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-canvas",
  ghost:
    "bg-transparent text-charcoal border border-transparent hover:border-charcoal",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-[10px]",
  md: "px-8 py-4 text-xs",
  lg: "px-10 py-5 text-xs",
};

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}

const baseStyles =
  "inline-flex items-center justify-center font-grotesk font-semibold uppercase tracking-[0.05em] transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal disabled:pointer-events-none disabled:opacity-50";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external = false,
      children,
      className = "",
      ...props
    },
    ref,
  ) => {
    const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    const motionProps = {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
    };

    if (href) {
      if (external) {
        return (
          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
            {...motionProps}
          >
            {children}
          </motion.a>
        );
      }

      return (
        <Link href={href} className={classes}>
          <motion.span
            className="inline-flex items-center justify-center"
            {...motionProps}
          >
            {children}
          </motion.span>
        </Link>
      );
    }

    return (
      <motion.button ref={ref} className={classes} {...motionProps} {...props}>
        {children}
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export default Button;

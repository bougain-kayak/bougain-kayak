import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import AnchorLink from "./AnchorLink";
import styles from "./Button.module.css";

type Variant = "primary" | "outline" | "light" | "outlineLight";

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  arrow = true,
  className = "",
  ...buttonProps
}: ButtonProps) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className={styles.arrow} size={18} aria-hidden />}
    </>
  );

  if (href) {
    return (
      <AnchorLink href={href} className={classes}>
        {content}
      </AnchorLink>
    );
  }

  return (
    <button className={classes} type="button" {...buttonProps}>
      {content}
    </button>
  );
}


import { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "lg" | "md" | "sm";
}

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={["btn", `btn--${variant}`, `btn--${size}`, className]
        .filter(Boolean)
        .join(" ")}
      disabled={disabled}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      <style>{buttonStyles}</style>
      {children}
    </button>
  );
}

const buttonStyles = `
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: none;
    font-family: var(--font-family);
    font-weight: var(--font-weight-bold);
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    white-space: nowrap;
  }

  .btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* ---- primary ---- */
  .btn--primary {
    background-color: var(--color-background-primary-btn);
    color: var(--color-text-inverse);
    border-radius: var(--radius-none);
  }
  .btn--primary:not(:disabled):hover {
    background-color: var(--color-background-active);
  }
  .btn--primary:not(:disabled):active {
    background-color: var(--color-background-pressed);
  }

  /* ---- secondary ---- */
  .btn--secondary {
    background-color: var(--color-background-secondary-btn);
    color: var(--color-text-inverse);
    border-radius: var(--radius-none);
  }
  .btn--secondary:not(:disabled):hover {
    background-color: var(--color-background-active);
  }
  .btn--secondary:not(:disabled):active {
    background-color: var(--color-background-pressed);
  }

  /* ---- outline ---- */
  .btn--outline {
    background-color: transparent;
    color: var(--color-text-primary);
    border: 2px solid var(--color-border-primary);
    border-radius: var(--radius-xl);
  }
  .btn--outline:not(:disabled):hover {
    background-color: var(--color-background-active);
    color: var(--color-text-inverse);
    border-color: transparent;
  }
  .btn--outline:not(:disabled):active {
    background-color: var(--color-background-pressed);
    color: var(--color-text-inverse);
    border-color: transparent;
  }

  /* ---- sizes: primary & secondary ---- */
  .btn--primary.btn--lg,
  .btn--secondary.btn--lg {
    padding: var(--spacing-lg) var(--spacing-2xl);
    height: 60px;
    font-size: var(--font-size-16);
  }
  .btn--primary.btn--md,
  .btn--secondary.btn--md {
    padding: var(--spacing-md) var(--spacing-xl);
    height: 50px;
    font-size: var(--font-size-15);
  }
  .btn--primary.btn--sm,
  .btn--secondary.btn--sm {
    padding: var(--spacing-sm) var(--spacing-lg);
    height: 40px;
    font-size: var(--font-size-14);
  }

  /* ---- sizes: outline ---- */
  .btn--outline.btn--lg {
    padding: var(--spacing-sm) var(--spacing-xl);
    height: 44px;
    font-size: var(--font-size-16);
  }
  .btn--outline.btn--md {
    padding: var(--spacing-xs) var(--spacing-lg);
    height: 34px;
    font-size: var(--font-size-15);
  }
  .btn--outline.btn--sm {
    padding: var(--spacing-xxs) var(--spacing-sm);
    height: 24px;
    font-size: var(--font-size-14);
  }
`;

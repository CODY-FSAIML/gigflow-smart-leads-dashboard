import { forwardRef } from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/30 disabled:cursor-not-allowed disabled:opacity-45";

    const sizeStyles = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-4 text-sm",
      lg: "h-12 px-5 text-base",
    };

    const variantStyles = {
      primary:
        "border border-white bg-white text-black shadow-[0_14px_45px_rgba(255,255,255,0.12)] hover:-translate-y-0.5 hover:bg-white/90",
      secondary:
        "border border-white/15 bg-white/[0.07] text-white hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.11]",
      ghost:
        "border border-transparent bg-transparent text-white/70 hover:bg-white/[0.07] hover:text-white",
      danger:
        "border border-white/15 bg-white/[0.06] text-white/75 hover:border-white/35 hover:bg-white/15 hover:text-white",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className || ""}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="h-4 w-4 rounded-full border-2 border-current/25 border-t-current animate-spin" />
            Loading
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;

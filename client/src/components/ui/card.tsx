import { forwardRef } from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "elevated";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", className, children, ...props }, ref) => {
    const baseStyles = "rounded-lg transition-all duration-300";

    const variantStyles = {
      default: "border border-white/10 bg-white/[0.045]",
      glass:
        "border border-white/10 bg-white/[0.055] shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl",
      elevated:
        "border border-white/15 bg-white/[0.075] shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl",
    };

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${className || ""}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;

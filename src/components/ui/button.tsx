import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-brand-500 text-charcoal-deep shadow-soft hover:bg-brand-400 hover:shadow-lift active:translate-y-px",
        secondary:
          "bg-white text-ink border border-line shadow-soft hover:border-brand-300 hover:text-brand-800 active:translate-y-px",
        outline:
          "border border-ink/15 bg-transparent text-ink hover:border-brand-600 hover:text-brand-800",
        ghost: "text-ink hover:bg-brand-50 hover:text-brand-800",
        mint: "bg-sand text-charcoal-deep hover:bg-brand-100",
        whatsapp:
          "bg-whatsapp-accent text-charcoal-deep shadow-soft hover:brightness-105 active:translate-y-px",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-12 px-7 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

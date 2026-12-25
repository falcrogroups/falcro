import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui Button, themed for Falcro: burnished bronze is the only action colour, obsidian ink on it (6.3:1).
const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,box-shadow,transform,color] duration-300 ease-out-quart focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-55 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-champagne text-ink shadow-[inset_0_1px_0_rgb(255_248_232/0.38),0_1px_2px_rgb(20_24_31/0.1),0_10px_24px_-14px_rgb(130_82_22/0.68)] hover:bg-champagne-hover hover:shadow-[inset_0_1px_0_rgb(255_248_232/0.44),0_2px_4px_rgb(20_24_31/0.12),0_16px_32px_-16px_rgb(130_82_22/0.78)]",
        secondary: "border border-line-strong bg-raised text-ink hover:border-ink/45 hover:bg-bg",
        ghost: "text-ink hover:bg-surface",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-[0.95rem]",
        lg: "h-14 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };

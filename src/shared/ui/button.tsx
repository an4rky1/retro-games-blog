import { ButtonHTMLAttributes, forwardRef } from "react"
import { cn } from "../lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger"
  size?: "sm" | "md" | "lg"
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] hover:bg-[rgb(var(--primary))]/90",
      secondary: "bg-[rgb(var(--secondary))] text-[rgb(var(--secondary-foreground))] hover:bg-[rgb(var(--secondary))]/90",
      success: "bg-[rgb(var(--nes-green))] text-[rgb(var(--background))] hover:bg-[rgb(var(--nes-green))]/90",
      danger: "bg-[rgb(var(--nes-red))] text-[rgb(var(--destructive-foreground))] hover:bg-[rgb(var(--nes-red))]/90",
    }
    
    const sizes = {
      sm: "px-4 py-2.5 text-[10px]",
      md: "px-4 py-3 text-xs",
      lg: "px-6 py-4 text-sm",
    }
    
    return (
      <button
        ref={ref}
        className={cn(
          "nes-btn font-bold border-4 border-[rgb(var(--foreground))] transition-all",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"

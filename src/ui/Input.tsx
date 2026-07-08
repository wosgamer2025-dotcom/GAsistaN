import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
      label?: string;
      icon?: React.ReactNode;
  }

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, icon, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    
    return (
      <div className="w-full space-y-1.5">
        {label && (
            <label 
                htmlFor={inputId} 
                className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1 cursor-pointer"
            >
                {label}
            </label>
        )}
        <div className="relative group">
            {icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                    {icon}
                </div>
            )}
            <input
                id={inputId}
                type={type}
                className={cn(
                "flex h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/10 focus-visible:border-primary disabled:cursor-not-aldüşüked disabled:opacity-50 transition-all shadow-sm",
                icon && "pl-10",
                className
                )}
                ref={ref}
                {...props}
            />
        </div>
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }



















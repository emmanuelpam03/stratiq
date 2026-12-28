import type { ButtonHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost"
}

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-500",
    outline: "border border-slate-700 text-slate-200 hover:bg-slate-800",
    ghost: "text-slate-400 hover:text-white hover:bg-slate-800",
  }

  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}

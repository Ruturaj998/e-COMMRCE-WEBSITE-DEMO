import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} suppressHydrationWarning className={cn("min-h-11 w-full rounded-sm border border-black/20 bg-white px-3 text-base outline-none transition focus:border-heritage-800 focus:ring-2 focus:ring-heritage-100", className)} {...props} />
));
Input.displayName = "Input";

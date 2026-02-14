"use client";

import { type InputHTMLAttributes, forwardRef } from "react";
import { Input } from "@/components/ui/Input";

interface InputWithIconProps extends InputHTMLAttributes<HTMLInputElement> {
  icon: React.ReactNode;
}

export const InputWithIcon = forwardRef<HTMLInputElement, InputWithIconProps>(
  ({ icon, className = "", ...props }, ref) => {
    return (
      <div className="relative">
        <div className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-slate-400 dark:text-slate-500">
          {icon}
        </div>
        <Input
          ref={ref}
          className={`pl-10 ${className}`}
          {...props}
        />
      </div>
    );
  }
);
InputWithIcon.displayName = "InputWithIcon";

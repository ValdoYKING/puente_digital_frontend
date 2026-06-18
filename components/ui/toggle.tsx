"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  pressed: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  ({ pressed, onPressedChange, className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={pressed}
        onClick={() => onPressedChange?.(!pressed)}
        className={`
          inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
          transition-all duration-200 cursor-pointer select-none
          ${
            pressed
              ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Toggle.displayName = "Toggle";
export { Toggle };

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, label, id, ...props }, ref) => (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="font-mono text-xs uppercase tracking-widest text-sand-100/70">
          {label}
        </label>
      )}
      <input
        type="range"
        id={id}
        ref={ref}
        className={cn(
          "h-2 w-full cursor-pointer appearance-none rounded-full bg-ocean-700 accent-coral-500",
          "[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-coral-500",
          className
        )}
        {...props}
      />
    </div>
  )
);
Slider.displayName = "Slider";

export { Slider };

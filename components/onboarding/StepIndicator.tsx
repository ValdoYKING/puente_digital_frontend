// components/onboarding/StepIndicator.tsx
"use client";

import type { OnboardingStep } from "@/types/onboarding";

interface StepIndicatorProps {
  stepActual: OnboardingStep;
  pasos: { id: OnboardingStep; label: string; icono: string }[];
}

export function StepIndicator({ stepActual, pasos }: StepIndicatorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {pasos.map((paso, index) => {
          const isActive = paso.id === stepActual;
          const isCompleted = paso.id < stepActual;
          const isLast = index === pasos.length - 1;

          return (
            <div key={paso.id} className="flex items-center flex-1">
              {/* Círculo del paso */}
              <div className="flex flex-col items-center group">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ease-[0.34,1.56,0.64,1] ${
                    isActive
                      ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-600/30 scale-110 ring-2 ring-purple-400/30"
                      : isCompleted
                      ? "bg-gradient-to-br from-emerald-500 to-green-500 text-white shadow-md shadow-emerald-500/20"
                      : "bg-zinc-800/50 text-zinc-500 border-2 border-zinc-700/50 group-hover:border-zinc-600 transition-colors"
                  }`}
                >
                  {isCompleted ? (
                    <svg className="w-5 h-5 animate-scale-in" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className={isActive ? "animate-bounce" : ""} style={isActive ? { animationDuration: '2s' } : {}}>
                      {paso.icono}
                    </span>
                  )}
                </div>
                <span
                  className={`text-xs mt-2 font-medium transition-all duration-300 hidden sm:block ${
                    isActive
                      ? "text-purple-400 font-bold"
                      : isCompleted
                      ? "text-emerald-400"
                      : "text-zinc-600 group-hover:text-zinc-400"
                  }`}
                >
                  {paso.label}
                </span>
              </div>

              {/* Línea conectora */}
              {!isLast && (
                <div className="flex-1 h-1 mx-3 mt-[-1.5rem] sm:mt-0 rounded-full overflow-hidden bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      isCompleted 
                        ? "bg-gradient-to-r from-emerald-500 to-green-500 w-full" 
                        : isActive 
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 w-1/2 animate-pulse-soft" 
                        : "w-0"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

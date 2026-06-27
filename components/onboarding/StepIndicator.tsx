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
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ease-[0.34,1.56,0.64,1] ${
                    isActive
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30 scale-110"
                      : isCompleted
                      ? "bg-emerald-500 text-white"
                      : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50"
                  }`}
                >
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    paso.icono
                  )}
                </div>
                <span
                  className={`text-xs mt-1.5 font-medium transition-colors hidden sm:block ${
                    isActive
                      ? "text-purple-400"
                      : isCompleted
                      ? "text-emerald-400"
                      : "text-zinc-600"
                  }`}
                >
                  {paso.label}
                </span>
              </div>

              {/* Línea conectora */}
              {!isLast && (
                <div className="flex-1 h-0.5 mx-2 mt-[-1.5rem] sm:mt-0">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isCompleted ? "bg-emerald-500" : "bg-zinc-800"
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

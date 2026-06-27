// components/onboarding/PasoUsername.tsx
"use client";

import { useUsernameAvailability } from "@/hooks/useUsernameAvailability";
import type { OnboardingData } from "@/types/onboarding";

interface PasoUsernameProps {
  data: OnboardingData;
  onUpdate: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
}

export function PasoUsername({ data, onUpdate, onNext }: PasoUsernameProps) {
  const {
    username,
    setUsername,
    availability,
    loading,
  } = useUsernameAvailability();

  const handleChange = (value: string) => {
    setUsername(value);
    // Actualizamos el username limpio en los datos del onboarding
    const sanitized = value.toLowerCase().replace(/[^a-z0-9_]/g, "");
    onUpdate({ username: sanitized });
  };

  const puedeContinuar = availability?.disponible === true;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="text-5xl mb-4 animate-bounce duration-[3000ms]">👤</div>
        <h2 className="text-2xl font-black tracking-tight text-zinc-100">
          Elige tu nombre de usuario
        </h2>
        <p className="text-sm text-zinc-500 max-w-md mx-auto">
          Este será tu identificador único. Asegúrate de que te represente, ¡no podrás cambiarlo después!
        </p>
      </div>

      <div className="max-w-md mx-auto space-y-3">
        {/* Campo de username */}
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-lg font-mono">@</span>
          <input
            type="text"
            placeholder="tu_usuario_unico"
            value={username}
            onChange={(e) => handleChange(e.target.value)}
            autoFocus
            className={`w-full pl-10 pr-4 py-4 bg-zinc-900/80 border-2 rounded-2xl text-base font-medium outline-none transition-all duration-300 text-zinc-200 placeholder-zinc-600 ${
              availability?.disponible === true
                ? "border-emerald-500/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                : availability?.disponible === false
                ? "border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                : "border-zinc-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            }`}
          />

          {/* Indicador visual */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {loading ? (
              <div className="w-5 h-5 border-2 border-zinc-600 border-t-purple-500 rounded-full animate-spin" />
            ) : availability?.disponible === true ? (
              <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : availability?.disponible === false ? (
              <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : null}
          </div>
        </div>

        {/* Mensaje de estado */}
        {availability && (
          <div
            className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
              availability.disponible
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                : "bg-red-500/10 border border-red-500/20 text-red-300"
            }`}
          >
            <div className="flex items-center gap-2">
              <span>{availability.disponible ? "✅" : "❌"}</span>
              <span>{availability.mensaje}</span>
            </div>

            {/* Sugerencias si no está disponible */}
            {!availability.disponible && availability.sugerencias && (
              <div className="mt-2 pl-6 space-y-1">
                <p className="text-xs text-zinc-500">Sugerencias:</p>
                {availability.sugerencias.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => handleChange(sug)}
                    className="block text-xs text-purple-400 hover:text-purple-300 transition-colors cursor-pointer hover:underline"
                  >
                    @{sug}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Requisitos */}
        <div className="space-y-2 text-xs text-zinc-600">
          <p className="font-medium text-zinc-500">Requisitos:</p>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${username.length >= 3 ? "bg-emerald-500" : "bg-zinc-700"}`} />
            <span>Mínimo 3 caracteres</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${/^[a-z0-9_]+$/.test(username) && username.length > 0 ? "bg-emerald-500" : "bg-zinc-700"}`} />
            <span>Solo minúsculas, números y guión bajo (_)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${username.length <= 30 ? "bg-emerald-500" : "bg-zinc-700"}`} />
            <span>Máximo 30 caracteres</span>
          </div>
        </div>
      </div>

      {/* Botón continuar */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onNext}
          disabled={!puedeContinuar}
          className="group relative px-10 py-4 bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-semibold rounded-full transition-all duration-500 ease-[0.34,1.56,0.64,1] disabled:scale-100 hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] disabled:shadow-none flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Continuar</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </div>
  );
}

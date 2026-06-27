// components/onboarding/PasoRedesSociales.tsx
"use client";

import { useState } from "react";
import type { OnboardingData } from "@/types/onboarding";
import { REDES_PREDEFINIDAS } from "@/types/onboarding";

interface PasoRedesSocialesProps {
  data: OnboardingData;
  onUpdate: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PasoRedesSociales({ data, onUpdate, onNext, onBack }: PasoRedesSocialesProps) {
  const [redes, setRedes] = useState<Record<string, string>>(data.redes_sociales);
  const [redActiva, setRedActiva] = useState<string>("");
  const [valorInput, setValorInput] = useState("");

  const agregarRed = () => {
    if (redActiva && valorInput.trim()) {
      const nuevas = { ...redes, [redActiva]: valorInput.trim() };
      setRedes(nuevas);
      onUpdate({ redes_sociales: nuevas });
      setRedActiva("");
      setValorInput("");
    }
  };

  const eliminarRed = (nombre: string) => {
    const nuevas = { ...redes };
    delete nuevas[nombre];
    setRedes(nuevas);
    onUpdate({ redes_sociales: nuevas });
  };

  const puedeContinuar = Object.keys(redes).length > 0;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="text-5xl mb-4 animate-float">🔗</div>
        <h2 className="text-2xl font-black tracking-tight text-zinc-100">
          Tus redes sociales
        </h2>
        <p className="text-sm text-zinc-500 max-w-md mx-auto">
          Agrega los enlaces a tus perfiles. Estos aparecerán en tu perfil público y en tu código QR.
        </p>
      </div>

      <div className="max-w-lg mx-auto space-y-5">
        {/* Grid de redes disponibles */}
        <div className="flex flex-wrap gap-2 justify-center">
          {REDES_PREDEFINIDAS.map((red) => {
            const yaAgregada = redes[red.nombre];
            return (
              <button
                key={red.nombre}
                onClick={() => {
                  if (yaAgregada) {
                    eliminarRed(red.nombre);
                  } else {
                    setRedActiva(red.nombre);
                    setValorInput("");
                  }
                }}
                className={`group px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 ease-[0.34,1.56,0.64,1] cursor-pointer ${
                  redActiva === red.nombre
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20 scale-105"
                    : yaAgregada
                    ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                    : "bg-zinc-800/50 text-zinc-400 border border-zinc-700/30 hover:bg-zinc-700/50 hover:text-zinc-200 hover:scale-105"
                }`}
              >
                <span className="mr-1.5">{red.icono}</span>
                {red.nombre}
                {yaAgregada && <span className="ml-1 text-emerald-400">✓</span>}
              </button>
            );
          })}
        </div>

        {/* Input para agregar red seleccionada */}
        {redActiva && !redes[redActiva] && (
          <div className="animate-fade-in">
            <div className="group rounded-2xl bg-zinc-900/40 border border-purple-500/30 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {REDES_PREDEFINIDAS.find(r => r.nombre === redActiva)?.icono}
                </span>
                <span className="text-sm font-bold text-zinc-200 capitalize">{redActiva}</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={REDES_PREDEFINIDAS.find(r => r.nombre === redActiva)?.placeholder || "Tu usuario"}
                  value={valorInput}
                  onChange={(e) => setValorInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && agregarRed()}
                  autoFocus
                  className="flex-1 px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 placeholder-zinc-600"
                />
                <button
                  onClick={agregarRed}
                  disabled={!valorInput.trim()}
                  className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-medium text-sm transition-all duration-300 active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                >
                  Agregar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Redes agregadas */}
        {Object.keys(redes).length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-zinc-500 font-medium text-center">
              {Object.keys(redes).length} red(es) agregada(s):
            </p>
            <div className="space-y-2">
              {Object.entries(redes).map(([nombre, valor]) => {
                const redInfo = REDES_PREDEFINIDAS.find(r => r.nombre === nombre);
                return (
                  <div
                    key={nombre}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60 group hover:border-zinc-700/60 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-lg">{redInfo?.icono || "🔗"}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-300 capitalize">{nombre}</p>
                        <p className="text-xs text-zinc-500 truncate">{valor}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => eliminarRed(nombre)}
                      className="text-zinc-600 hover:text-red-400 text-sm transition-colors p-1 cursor-pointer"
                      title={`Eliminar ${nombre}`}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Botones */}
      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={onBack}
          className="px-8 py-4 bg-zinc-900/80 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-medium rounded-full transition-all duration-300 cursor-pointer"
        >
          ← Atrás
        </button>
        <button
          onClick={() => {
            onUpdate({ redes_sociales: redes });
            onNext();
          }}
          disabled={!puedeContinuar}
          className="group relative px-10 py-4 bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-semibold rounded-full transition-all duration-500 ease-[0.34,1.56,0.64,1] disabled:scale-100 hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] disabled:shadow-none flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          {puedeContinuar ? (
            <>Finalizar →</>
          ) : (
            <>Agrega al menos una red</>
          )}
        </button>
      </div>
    </div>
  );
}

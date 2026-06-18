"use client";

import { Toggle } from "@/components/ui/toggle";

interface PrivacyPanelProps {
  redes: Record<string, string>;
  privacidad: Record<string, boolean>;
  onChange: (privacidad: Record<string, boolean>) => void;
}

const iconosRedes: Record<string, string> = {
  whatsapp: "📱",
  instagram: "📸",
  facebook: "👤",
  twitter: "🐦",
  tiktok: "🎵",
  telegram: "✈️",
  linkedin: "💼",
  youtube: "▶️",
  github: "💻",
  discord: "🎮",
  snapchat: "👻",
  spotify: "🎧",
};

export function PrivacyPanel({
  redes,
  privacidad,
  onChange,
}: PrivacyPanelProps) {
  const entradasRedes = Object.entries(redes);

  if (entradasRedes.length === 0) {
    return (
      <div className="text-center py-6 text-zinc-400">
        <p className="text-sm">No tienes redes sociales configuradas</p>
      </div>
    );
  }

  const toggleRed = (red: string) => {
    onChange({
      ...privacidad,
      [red]: privacidad[red] === false ? true : false,
    });
  };

  return (
    <div className="space-y-2">
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
        Selecciona qué redes serán visibles al compartir tu perfil:
      </p>
      {entradasRedes.map(([red, valor]) => (
        <div
          key={red}
          className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg">{iconosRedes[red] || "🔗"}</span>
            <div>
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 capitalize">
                {red}
              </p>
              <p className="text-xs text-zinc-400">{valor}</p>
            </div>
          </div>
          <Toggle
            pressed={privacidad[red] !== false}
            onPressedChange={() => toggleRed(red)}
          >
            {privacidad[red] !== false ? "Visible" : "Oculto"}
          </Toggle>
        </div>
      ))}
    </div>
  );
}
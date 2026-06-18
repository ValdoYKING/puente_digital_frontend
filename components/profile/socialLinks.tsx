"use client";

import type { UsuarioPerfil } from "@/types";

interface SocialLinksProps {
  usuario: UsuarioPerfil;
  soloVisibles?: boolean;
  privacidad?: Record<string, boolean>;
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

function generarUrl(red: string, valor: string): string {
  const mapUrl: Record<string, (v: string) => string> = {
    whatsapp: (v) => `https://wa.me/${v.replace(/[^0-9]/g, "")}`,
    telegram: (v) => `https://t.me/${v.replace("@", "")}`,
    instagram: (v) => `https://instagram.com/${v.replace("@", "")}`,
    facebook: (v) => `https://facebook.com/${v}`,
    twitter: (v) => `https://x.com/${v.replace("@", "")}`,
    tiktok: (v) => `https://tiktok.com/@${v.replace("@", "")}`,
    youtube: (v) => `https://youtube.com/@${v.replace("@", "")}`,
    github: (v) => `https://github.com/${v}`,
    linkedin: (v) => `https://linkedin.com/in/${v}`,
    discord: (v) => `https://discord.com/users/${v}`,
    spotify: (v) => `https://open.spotify.com/user/${v}`,
    snapchat: (v) => `https://snapchat.com/add/${v}`,
  };
  const fn = mapUrl[red];
  if (fn) return fn(valor);
  if (valor.startsWith("http")) return valor;
  return `https://${valor}`;
}

export function SocialLinks({
  usuario,
  soloVisibles = false,
  privacidad,
}: SocialLinksProps) {
  const redes = usuario.redes_sociales || {};
  const privacidadRedes =
    privacidad || usuario.configuracion_perfil?.privacidad_redes || {};

  const redesFiltradas = Object.entries(redes).filter(([red]) => {
    if (!soloVisibles) return true;
    return privacidadRedes[red] !== false;
  });

  if (redesFiltradas.length === 0) {
    return (
      <div className="text-center py-8 text-zinc-400">
        <p className="text-lg mb-1">🔗</p>
        <p className="text-sm">No hay redes sociales para mostrar</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {redesFiltradas.map(([red, valor]) => (
        <a
          key={red}
          href={generarUrl(red, valor)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
        >
          <span className="text-xl">{iconosRedes[red] || "🔗"}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 capitalize">
              {red}
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 truncate">
              {valor}
            </p>
          </div>
          <span className="text-zinc-300 dark:text-zinc-600 group-hover:text-violet-500 transition-colors">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
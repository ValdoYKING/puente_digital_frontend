"use client";

import type { UsuarioPerfil } from "@/types";

interface ProfileHeaderProps {
  usuario: UsuarioPerfil;
}

export function ProfileHeader({ usuario }: ProfileHeaderProps) {
  const iniciales = usuario.nombre_completo
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Avatar */}
      <div className="relative">
        {usuario.avatar_url ? (
          <img
            src={usuario.avatar_url}
            alt={usuario.nombre_completo}
            className="w-24 h-24 rounded-full object-cover ring-4 ring-violet-500/20"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center ring-4 ring-violet-500/20">
            <span className="text-2xl font-bold text-white">{iniciales}</span>
          </div>
        )}
        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center">
          <span className="text-white text-xs">✓</span>
        </div>
      </div>

      {/* Información */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {usuario.nombre_completo}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
          @{usuario.username}
        </p>
      </div>
    </div>
  );
}

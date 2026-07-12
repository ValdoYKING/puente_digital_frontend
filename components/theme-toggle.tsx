"use client";

import { useTheme } from "./theme-provider";
import type { Tema } from "@/types";

const temas: { value: Tema; label: string; icon: string }[] = [
  { value: "system", label: "Sistema", icon: "🖥️" },
  { value: "light", label: "Claro", icon: "☀️" },
  { value: "dark", label: "Oscuro", icon: "🌙" },
];

interface ThemeToggleProps {
  floating?: boolean;
}

export function ThemeToggle({ floating = false }: ThemeToggleProps) {
  const { tema, setTema } = useTheme();

  const cycleTheme = () => {
    const currentIndex = temas.findIndex((t) => t.value === tema);
    const nextIndex = (currentIndex + 1) % temas.length;
    setTema(temas[nextIndex].value);
  };

  const activeTheme = temas.find((t) => t.value === tema) || temas[0];

  return (
    <button
      onClick={cycleTheme}
      className={`
        flex items-center justify-center rounded-full transition-all duration-500 select-none cursor-pointer group active:scale-90
        ${
          floating
            ? "w-12 h-12 bg-zinc-950/80 hover:bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/50 text-lg shadow-2xl shadow-cyan-500/10 hover:scale-110"
            : "w-10 h-10 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-850 hover:border-zinc-700/80 text-md shadow-sm"
        }
      `}
      title={`Tema actual: ${activeTheme.label}. Clic para cambiar.`}
    >
      <span className="transform transition-transform duration-500 group-hover:rotate-12 text-zinc-300 group-hover:text-cyan-400">
        {activeTheme.icon}
      </span>
    </button>
  );
}

"use client";

import { useTheme } from "./theme-provider";
import type { Tema } from "@/types";

const temas: { value: Tema; label: string; icon: string }[] = [
  { value: "system", label: "Sistema", icon: "🖥️" },
  { value: "light", label: "Claro", icon: "☀️" },
  { value: "dark", label: "Oscuro", icon: "🌙" },
];

export function ThemeToggle() {
  const { tema, setTema } = useTheme();

  return (
    <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1">
      {temas.map((t) => (
        <button
          key={t.value}
          onClick={() => setTema(t.value)}
          className={`
            px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
            ${
              tema === t.value
                ? "bg-white dark:bg-zinc-700 shadow-sm text-violet-600 dark:text-violet-400"
                : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            }
          `}
          title={t.label}
        >
          <span className="mr-1">{t.icon}</span>
          <span className="hidden sm:inline">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

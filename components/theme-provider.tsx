"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Tema } from "@/types";

type ThemeContextType = {
  tema: Tema;
  setTema: (tema: Tema) => void;
  resolvedTheme: "light" | "dark";
};

const ThemeContext = createContext<ThemeContextType>({
  tema: "system",
  setTema: () => {},
  resolvedTheme: "light",
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [tema, setTema] = useState<Tema>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  // Cargar tema guardado al montar
  useEffect(() => {
    const stored = localStorage.getItem("puente-tema") as Tema | null;
    if (stored) setTema(stored);
  }, []);

  // Detectar cambios del sistema y aplicar tema
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      let resolved: "light" | "dark";
      if (tema === "system") {
        resolved = mediaQuery.matches ? "dark" : "light";
      } else {
        resolved = tema;
      }
      setResolvedTheme(resolved);
      document.documentElement.classList.toggle("dark", resolved === "dark");
    };

    applyTheme();
    mediaQuery.addEventListener("change", applyTheme);
    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [tema]);

  const handleSetTema = (nuevoTema: Tema) => {
    setTema(nuevoTema);
    localStorage.setItem("puente-tema", nuevoTema);
  };

  return (
    <ThemeContext.Provider
      value={{ tema, setTema: handleSetTema, resolvedTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

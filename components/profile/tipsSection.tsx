"use client";

import { useEffect, useState } from "react";
import type { TipSocial } from "@/types";
import { usuarioService } from "@/services/usuarioService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const iconosCategoria: Partial<Record<string, string>> = {
  "Romper el hielo": "🧊",
  "Lenguaje corporal": "🫃",
  Conversación: "💬",
  Confianza: "💪",
  "Primera impresión": "✨",
  Networking: "🤝",
  Amistad: "👥",
  Citas: "💕",
};

export function TipsSection() {
  const [tips, setTips] = useState<TipSocial[]>([]);
  const [cargando, setCargando] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState<string | null>(null);

  useEffect(() => {
    usuarioService.getTips().then((data) => {
      if (data) setTips(data);
      setCargando(false);
    });
  }, []);

  const categorias: string[] = [
    ...new Set(tips.map((t) => t.categoria).filter((c): c is string => !!c)),
  ];

  const tipsFiltrados = categoriaActiva
    ? tips.filter((t) => t.categoria === categoriaActiva)
    : tips;

  if (cargando) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-violet-600/30"></div>
          <p className="text-sm text-zinc-400">Cargando consejos...</p>
        </div>
      </div>
    );
  }

  return (
    <section>
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          💡 Tips para socializar
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Consejos para ayudarte a conectar con más personas
        </p>
      </div>

      {/* Filtro de categorías */}
      {categorias.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          <button
            onClick={() => setCategoriaActiva(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              !categoriaActiva
                ? "bg-violet-600 text-white"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            Todos
          </button>
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                categoriaActiva === cat
                  ? "bg-violet-600 text-white"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              {iconosCategoria[cat!] || "📌"} {cat}
            </button>
          ))}
        </div>
      )}

      {/* Lista de tips */}
      {tipsFiltrados.length === 0 ? (
        <div className="text-center py-8 text-zinc-400">
          <p className="text-lg mb-1">📭</p>
          <p className="text-sm">No hay tips disponibles</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {tipsFiltrados.map((tip) => (
            <Card key={tip.id} hover>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle>{tip.titulo}</CardTitle>
                  {tip.categoria && (
                    <span className="text-xs bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {iconosCategoria[tip.categoria] || "📌"} {tip.categoria}
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tip.contenido}
                </p>
                {tip.imagen_url && (
                  <img
                    src={tip.imagen_url}
                    alt={tip.titulo}
                    className="mt-3 rounded-lg w-full h-32 object-cover"
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
// hooks/useUsernameAvailability.ts
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { UsernameAvailability } from "@/types/onboarding";
import { createClient } from "@/lib/supabase/client";

/**
 * Hook para verificar disponibilidad de username con debounce de 300ms.
 * 
 * Estrategia de "bloqueo":
 * En lugar de bloquear el username a nivel de aplicación (que es frágil),
 * usamos una estrategia de "reserva optimista" donde:
 * - El frontend verifica disponibilidad en tiempo real
 * - Al hacer submit, el username y los datos se pasan en raw_user_meta_data
 * - El TRIGGER de PostgreSQL maneja conflictos de concurrencia
 * - Si hay colisión, el trigger genera un username alternativo automáticamente
 * 
 * Para una estrategia más agresiva de bloqueo, se podría usar una tabla
 * "reservas_username" con TTL, pero añade complejidad innecesaria.
 */
export function useUsernameAvailability() {
  const [username, setUsername] = useState("");
  const [availability, setAvailability] = useState<UsernameAvailability | null>(null);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const supabase = createClient();

  const checkAvailability = useCallback(async (value: string) => {
    if (value.length < 3) {
      setAvailability(null);
      return;
    }

    setLoading(true);

    try {
      // 1. Validación básica de formato
      if (!/^[a-z0-9_]+$/.test(value)) {
        setAvailability({
          disponible: false,
          mensaje: "Solo letras minúsculas, números y guión bajo (_)",
        });
        setLoading(false);
        return;
      }

      if (value.length > 30) {
        setAvailability({
          disponible: false,
          mensaje: "Máximo 30 caracteres",
        });
        setLoading(false);
        return;
      }

      // 2. Consultar Supabase directamente para verificar disponibilidad
      const { data, error } = await supabase
        .from("usuarios")
        .select("username", { count: "exact", head: true })
        .eq("username", value);

      if (error) {
        console.error("Error verificando username:", error);
        setAvailability({
          disponible: false,
          mensaje: "Error al verificar disponibilidad",
        });
        setLoading(false);
        return;
      }

      // Como usamos head: true, data es null pero count nos da la info
      // Alternativa: verificar si existe algún registro
      const { count } = await supabase
        .from("usuarios")
        .select("*", { count: "exact", head: true })
        .eq("username", value);

      if (count && count > 0) {
        // Generar sugerencias
        const sugerencias = generarSugerencias(value);
        setAvailability({
          disponible: false,
          mensaje: "Este nombre de usuario ya está ocupado",
          sugerencias,
        });
      } else {
        setAvailability({
          disponible: true,
          mensaje: "¡Disponible!",
        });
      }
    } catch (err) {
      console.error("Error inesperado:", err);
      setAvailability({
        disponible: false,
        mensaje: "Error de conexión",
      });
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  const onChange = useCallback((value: string) => {
    // Sanitizar: solo minúsculas, números, guión bajo
    const sanitized = value.toLowerCase().replace(/[^a-z0-9_]/g, "");
    setUsername(sanitized);

    // Debounce de 300ms
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (sanitized.length < 3) {
      setAvailability(null);
      return;
    }

    debounceRef.current = setTimeout(() => {
      checkAvailability(sanitized);
    }, 300);
  }, [checkAvailability]);

  // Limpiar timeout al desmontar
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return {
    username,
    setUsername: onChange,
    availability,
    loading,
    checkAvailability,
  };
}

function generarSugerencias(username: string): string[] {
  const rand = () => Math.random().toString(36).substring(2, 5);
  return [
    `${username}_${rand()}`,
    `${username}${Math.floor(Math.random() * 999)}`,
    `${username}_${rand()}${Math.floor(Math.random() * 99)}`,
  ];
}

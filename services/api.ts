// services/api.ts
import { UsuarioPerfil } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export const usuarioService = {
  // Obtener el perfil público de un usuario por su username
  getPerfil: async (username: string): Promise<UsuarioPerfil | null> => {
    try {
      const res = await fetch(`${API_BASE_URL}/usuarios/perfil/${username}`, {
        cache: "no-store", // Evita respuestas cacheadas viejas
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error("Error fetching perfil:", error);
      return null;
    }
  },
};
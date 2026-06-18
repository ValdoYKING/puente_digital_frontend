import type { UsuarioPerfil, TipSocial, InteraccionQR } from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    return null;
  }
}

export const usuarioService = {
  // Obtener perfil público por username
  getPerfil: async (username: string): Promise<UsuarioPerfil | null> => {
    return fetchApi<UsuarioPerfil>(`/usuarios/perfil/${username}`);
  },

  // Generar un nuevo código QR/NFC
  generarQR: async (
    usuarioId: string,
    metodo: "QR" | "NFC"
  ): Promise<InteraccionQR | null> => {
    return fetchApi<InteraccionQR>("/interacciones/generar", {
      method: "POST",
      body: JSON.stringify({ usuario_id: usuarioId, metodo }),
    });
  },

  // Escanear/validar un token
  escanearToken: async (
    tokenId: string
  ): Promise<{ success: boolean; usuario_id: string } | null> => {
    return fetchApi(`/interacciones/escanear/${tokenId}`);
  },

  // Obtener tips activos
  getTips: async (): Promise<TipSocial[] | null> => {
    return fetchApi<TipSocial[]>("/tips/");
  },
};

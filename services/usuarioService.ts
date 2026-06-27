import type { UsuarioPerfil, TipSocial, InteraccionQR, UsuarioUpdate } from "@/types";
import { createClient } from "@/lib/supabase/client";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

// Creamos una instancia del cliente de Supabase que usaremos en este servicio
const supabase = createClient();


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

    // Actualizar el perfil del usuario autenticado
  actualizarPerfil: async (
    perfilData: UsuarioUpdate
  ): Promise<UsuarioPerfil | null> => {
    // 1. Obtenemos la sesión actual del usuario desde Supabase.
    //    Esto nos dará el token de acceso (JWT) necesario para autenticar la petición.
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      console.error("Error: No hay sesión de usuario activa.");
      // Aquí podrías redirigir al login o mostrar un error.
      return null;
    }

    // 2. Realizamos la llamada a nuestra API, incluyendo el token en la cabecera.
    return fetchApi<UsuarioPerfil>("/usuarios/mi-perfil", {
      method: "PUT",
      headers: {
        // El backend usará este token para verificar quién es el usuario.
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify(perfilData),
    });
  },

  // Obtener tips activos
  getTips: async (): Promise<TipSocial[] | null> => {
    return fetchApi<TipSocial[]>("/tips/");
  },
};

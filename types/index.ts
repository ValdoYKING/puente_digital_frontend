// types/index.ts

export interface UsuarioPerfil {
  id: string;
  username: string;
  nombre_completo: string;
  avatar_url: string | null;
  redes_sociales: Record<string, string>;
  configuracion_perfil: {
    tema: string;
    privacidad_redes?: Record<string, boolean>;
  };
}

export interface TipSocial {
  id: number;
  titulo: string;
  contenido: string;
  categoria?: string;
  imagen_url?: string | null;
}

export interface InteraccionQR {
  id: string;
  usuario_id: string;
  metodo: string;
  fue_escaneado: boolean;
  creado_en: string;
  escaneado_en?: string | null;
}

export type Tema = "system" | "light" | "dark";

export interface UsuarioUpdate {
  username?: string;
  nombre_completo?: string;
  avatar_url?: string | null;
  redes_sociales?: Record<string, string>;
  configuracion_perfil?: {
    tema?: string;
    privacidad_redes?: Record<string, boolean>;
  };
}
// types/onboarding.ts - Tipos para el formulario multi-paso

export interface OnboardingData {
  // Paso 1: Username
  username: string;

  // Paso 2: Credenciales / OAuth
  email: string;
  password: string;

  // Paso 3: Datos de perfil
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  genero: string;
  sexo_biologico: string;
  fecha_nacimiento: string;
  avatar_url: string; // URL del avatar seleccionado/subido
  avatar_tipo: "predefinido" | "propio";

  // Paso 4: Redes sociales
  redes_sociales: Record<string, string>;

  // Metadata
  provider?: "email" | "google";
}

export type OnboardingStep = 1 | 2 | 3 | 4 | 5;

export interface UsernameAvailability {
  disponible: boolean;
  mensaje: string;
  sugerencias?: string[];
}

export const AVATARES_PREDEFINIDOS = [
  { id: "av-1", emoji: "😎", label: "Cool" },
  { id: "av-2", emoji: "🚀", label: "Astronauta" },
  { id: "av-3", emoji: "🎨", label: "Artista" },
  { id: "av-4", emoji: "🧠", label: "Genio" },
  { id: "av-5", emoji: "🦊", label: "Zorro" },
  { id: "av-6", emoji: "🐱", label: "Gato" },
  { id: "av-7", emoji: "🐉", label: "Dragón" },
  { id: "av-8", emoji: "🌟", label: "Estrella" },
  { id: "av-9", emoji: "🎮", label: "Gamer" },
  { id: "av-10", emoji: "📚", label: "Lector" },
  { id: "av-11", emoji: "🎵", label: "Músico" },
  { id: "av-12", emoji: "🌊", label: "Ola" },
  { id: "av-13", emoji: "🔥", label: "Fuego" },
  { id: "av-14", emoji: "💪", label: "Fitness" },
  { id: "av-15", emoji: "🧘", label: "Zen" },
  { id: "av-16", emoji: "🌈", label: "Arcoíris" },
];

export const GENEROS = [
  { value: "masculino", label: "Masculino" },
  { value: "femenino", label: "Femenino" },
  { value: "no-binario", label: "No binario" },
  { value: "genero-fluido", label: "Género fluido" },
  { value: "agenero", label: "Agénero" },
  { value: "bigenero", label: "Bigénero" },
  { value: "transgenero", label: "Transgénero" },
  { value: "intersexual", label: "Intersexual" },
  { value: "prefiero-no-decir", label: "Prefiero no decirlo" },
  { value: "otro", label: "Otro" },
];

export const SEXOS = [
  { value: "masculino", label: "Masculino" },
  { value: "femenino", label: "Femenino" },
  { value: "intersexual", label: "Intersexual" },
  { value: "prefiero-no-decir", label: "Prefiero no decirlo" },
];

export const REDES_PREDEFINIDAS = [
  { nombre: "instagram", icono: "📸", placeholder: "@tu_usuario", color: "from-pink-500 to-rose-500" },
  { nombre: "facebook", icono: "👤", placeholder: "tu.perfil", color: "from-blue-600 to-blue-700" },
  { nombre: "twitter", icono: "🐦", placeholder: "@tu_usuario", color: "from-sky-500 to-sky-600" },
  { nombre: "tiktok", icono: "🎵", placeholder: "@tu_usuario", color: "from-zinc-800 to-zinc-900" },
  { nombre: "whatsapp", icono: "📱", placeholder: "+52 123 456 7890", color: "from-emerald-500 to-green-600" },
  { nombre: "telegram", icono: "✈️", placeholder: "@tu_usuario", color: "from-sky-400 to-blue-500" },
  { nombre: "linkedin", icono: "💼", placeholder: "tu-perfil", color: "from-blue-500 to-blue-600" },
  { nombre: "youtube", icono: "▶️", placeholder: "@tu_canal", color: "from-red-500 to-rose-600" },
  { nombre: "github", icono: "💻", placeholder: "tu_usuario", color: "from-gray-700 to-gray-900" },
  { nombre: "discord", icono: "🎮", placeholder: "usuario#0000", color: "from-indigo-500 to-purple-600" },
  { nombre: "snapchat", icono: "👻", placeholder: "tu_usuario", color: "from-yellow-400 to-yellow-500" },
  { nombre: "spotify", icono: "🎧", placeholder: "tu_usuario", color: "from-green-400 to-emerald-500" },
  { nombre: "reddit", icono: "🤖", placeholder: "u/tu_usuario", color: "from-orange-500 to-red-500" },
  { nombre: "portafolio", icono: "🌐", placeholder: "https://tusitio.com", color: "from-violet-500 to-purple-600" },
];

export const DATA_INICIAL: OnboardingData = {
  username: "",
  email: "",
  password: "",
  nombre: "",
  apellido_paterno: "",
  apellido_materno: "",
  genero: "",
  sexo_biologico: "",
  fecha_nacimiento: "",
  avatar_url: "",
  avatar_tipo: "predefinido",
  redes_sociales: {},
  provider: "email",
};

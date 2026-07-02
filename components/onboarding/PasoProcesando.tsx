// components/onboarding/PasoProcesando.tsx
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { OnboardingData } from "@/types/onboarding";

interface PasoProcesandoProps {
  data: OnboardingData;
  onComplete: (username: string) => void;
  onError: (error: string) => void;
}

type EstadoProceso =
  | "validando"
  | "registrando"
  | "creando_perfil"
  | "guardando_redes"
  | "completado"
  | "error";

interface EstadoItem {
  estado: EstadoProceso;
  mensaje: string;
  icono: string;
  descripcion: string;
}

const ESTADOS: EstadoItem[] = [
  { estado: "validando", mensaje: "Validando datos...", icono: "🔍", descripcion: "Verificando que todo esté correcto" },
  { estado: "registrando", mensaje: "Registrando tu cuenta...", icono: "🔐", descripcion: "Creando tu acceso seguro" },
  { estado: "creando_perfil", mensaje: "Creando tu perfil digital...", icono: "👤", descripcion: "Preparando tu espacio personal" },
  { estado: "guardando_redes", mensaje: "Guardando tus redes sociales...", icono: "🔗", descripcion: "Conectando tus plataformas" },
  { estado: "completado", mensaje: "¡Todo listo! Redirigiendo...", icono: "✅", descripcion: "Tu puente digital está activo" },
];

export function PasoProcesando({ data, onComplete, onError }: PasoProcesandoProps) {
  const [estadoActual, setEstadoActual] = useState<EstadoProceso>("validando");
  const [progreso, setProgreso] = useState(0);
  const [tiempoTranscurrido, setTiempoTranscurrido] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    let cancelado = false;

    // Timer para mostrar tiempo
    const timer = setInterval(() => {
      if (!cancelado) setTiempoTranscurrido((t) => t + 1);
    }, 1000);

    const ejecutarProceso = async () => {
      try {
        // --- PASO 1: Validar ---
        if (cancelado) return;
        setEstadoActual("validando");
        await new Promise((r) => setTimeout(r, 1000));

        // --- PASO 2: Registrar en Supabase Auth ---
        if (cancelado) return;
        setEstadoActual("registrando");
        setProgreso(25);

        let authResult;
        
        if (data.provider === "google") {
          const { data: { session } } = await supabase.auth.getSession();
          if (!session) {
            throw new Error("No se encontró sesión de Google. Intenta de nuevo.");
          }
          authResult = { data: { user: session.user }, error: null };
        } else {
          authResult = await supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
              data: {
                username: data.username,
                nombre_completo: `${data.nombre} ${data.apellido_paterno}${data.apellido_materno ? " " + data.apellido_materno : ""}`,
                avatar_url: data.avatar_url || "",
                genero: data.genero || "",
                sexo_biologico: data.sexo_biologico || "",
                fecha_nacimiento: data.fecha_nacimiento || "",
                redes_sociales: data.redes_sociales,
              },
            },
          });
        }

        if (cancelado) return;

        if (authResult.error) {
          throw new Error(authResult.error.message);
        }

        setProgreso(50);
        await new Promise((r) => setTimeout(r, 800));

        // --- PASO 3: Esperar a que el TRIGGER cree el perfil ---
        if (cancelado) return;
        setEstadoActual("creando_perfil");
        setProgreso(65);

        const userId = authResult.data.user?.id;

        if (!userId) {
          throw new Error("No se pudo obtener el ID del usuario");
        }

        let perfilCreado = false;
        let intentos = 0;
        const maxIntentos = 15;

        while (!perfilCreado && intentos < maxIntentos && !cancelado) {
          await new Promise((r) => setTimeout(r, 1000));
          intentos++;

          const { data: perfil } = await supabase
            .from("usuarios")
            .select("*")
            .eq("id", userId)
            .single();

          if (perfil) {
            perfilCreado = true;
          }
        }

        if (cancelado) return;

        if (!perfilCreado) {
          console.warn("Trigger no respondió, creando perfil manualmente...");
          
          const { error: insertError } = await supabase
            .from("usuarios")
            .insert({
              id: userId,
              username: data.username,
              nombre_completo: `${data.nombre} ${data.apellido_paterno}${data.apellido_materno ? " " + data.apellido_materno : ""}`,
              avatar_url: data.avatar_url || null,
              genero: data.genero || null,
              sexo_biologico: data.sexo_biologico || null,
              fecha_nacimiento: data.fecha_nacimiento || null,
              redes_sociales: data.redes_sociales,
              configuracion_perfil: { tema: "oscuro" },
            });

          if (insertError) {
            throw new Error(`Error al crear perfil: ${insertError.message}`);
          }
        }

        setProgreso(80);
        await new Promise((r) => setTimeout(r, 600));

        // --- PASO 4: Guardar redes sociales ---
        if (cancelado) return;
        setEstadoActual("guardando_redes");
        setProgreso(90);

        const { error: updateError } = await supabase
          .from("usuarios")
          .update({
            redes_sociales: data.redes_sociales,
          })
          .eq("id", userId);

        if (updateError) {
          console.warn("Error actualizando redes (no crítico):", updateError);
        }

        // --- PASO 5: Completado ---
        if (cancelado) return;
        setEstadoActual("completado");
        setProgreso(100);

        clearInterval(timer);

        await new Promise((r) => setTimeout(r, 2000));

        if (!cancelado) {
          onComplete(data.username);
        }

      } catch (err: any) {
        clearInterval(timer);
        if (!cancelado) {
          setEstadoActual("error");
          onError(err.message || "Error inesperado durante el registro");
        }
      }
    };

    ejecutarProceso();

    return () => {
      cancelado = true;
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <div className="text-6xl mb-4" style={{ animation: estadoActual === "completado" ? 'bounce 0.5s ease infinite' : estadoActual === "error" ? 'shake 0.5s ease' : 'float 3s ease-in-out infinite' }}>
          {estadoActual === "completado" ? "🎉" : estadoActual === "error" ? "❌" : "⚙️"}
        </div>
        <h2 className="text-3xl font-black tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
          {estadoActual === "completado"
            ? "¡Perfil creado con éxito!"
            : estadoActual === "error"
            ? "Algo salió mal"
            : "Preparando tu perfil"}
        </h2>
        <p className="text-sm text-zinc-500">
          {estadoActual === "completado"
            ? "Redirigiendo a tu perfil..."
            : estadoActual === "error"
            ? "Revisa los detalles e intenta de nuevo"
            : "Esto tomará solo unos segundos"}
        </p>
      </div>

      {/* Barra de progreso */}
      <div className="max-w-md mx-auto">
        <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden ${
              estadoActual === "error"
                ? "bg-red-500"
                : "bg-gradient-to-r from-purple-500 via-pink-500 to-sky-500 animate-gradient"
            }`}
            style={{ width: `${progreso}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          </div>
        </div>
        <p className="text-xs text-zinc-600 text-center mt-2">
          {tiempoTranscurrido}s
        </p>
      </div>

      {/* Lista de estados */}
      <div className="max-w-sm mx-auto space-y-3">
        {ESTADOS.map((item) => {
          const idx = ESTADOS.findIndex((e) => e.estado === item.estado);
          const idxActual = ESTADOS.findIndex((e) => e.estado === estadoActual);
          const isCompleted = idx < idxActual;
          const isActive = idx === idxActual;
          const isPending = idx > idxActual;

          return (
            <div
              key={item.estado}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-500 ease-[0.34,1.56,0.64,1] ${
                isActive
                  ? "bg-purple-500/10 border border-purple-500/20 scale-[1.02]"
                  : isCompleted
                  ? "bg-emerald-500/5 border border-emerald-500/10"
                  : isPending
                  ? "bg-zinc-900/20 border border-zinc-800/30 opacity-40"
                  : "bg-zinc-900/20 border border-zinc-800/30 opacity-80"
              }`}
            >
              {/* Icono */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-500 flex-shrink-0 ${
                  isActive
                    ? "bg-gradient-to-br from-purple-600 to-pink-600 shadow-lg shadow-purple-600/20"
                    : isCompleted
                    ? "bg-gradient-to-br from-emerald-500 to-green-500"
                    : "bg-zinc-800"
                }`}
              >
                {isCompleted ? (
                  <svg className="w-5 h-5 text-white animate-scale-in" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-white">{item.icono}</span>
                )}
              </div>

              {/* Texto */}
              <div className="flex-1 min-w-0">
                <span
                  className={`text-sm font-medium block ${
                    isActive
                      ? "text-purple-200"
                      : isCompleted
                      ? "text-emerald-300"
                      : "text-zinc-500"
                  }`}
                >
                  {item.mensaje}
                </span>
                {isActive && (
                  <span className="text-xs text-zinc-500 mt-0.5 block">
                    {item.descripcion}
                  </span>
                )}
              </div>

              {/* Spinner si está activo */}
              {isActive && (
                <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

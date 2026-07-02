// app/onboarding/page.tsx
"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { PasoUsername } from "@/components/onboarding/PasoUsername";
import { PasoCredenciales } from "@/components/onboarding/PasoCredenciales";
import { PasoPerfil } from "@/components/onboarding/PasoPerfil";
import { PasoRedesSociales } from "@/components/onboarding/PasoRedesSociales";
import { PasoProcesando } from "@/components/onboarding/PasoProcesando";
import { ThemeToggle } from "@/components/theme-toggle";
import type { OnboardingData, OnboardingStep } from "@/types/onboarding";
import { DATA_INICIAL } from "@/types/onboarding";

const PASOS = [
  { id: 1 as OnboardingStep, label: "Usuario", icono: "👤" },
  { id: 2 as OnboardingStep, label: "Cuenta", icono: "🔐" },
  { id: 3 as OnboardingStep, label: "Perfil", icono: "📋" },
  { id: 4 as OnboardingStep, label: "Redes", icono: "🔗" },
  { id: 5 as OnboardingStep, label: "Listo", icono: "🎉" },
];

function OnboardingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pasoActual, setPasoActual] = useState<OnboardingStep>(1);
  const [data, setData] = useState<OnboardingData>(DATA_INICIAL);
  const [error, setError] = useState("");
  const [mostrarProcesando, setMostrarProcesando] = useState(false);
  const supabase = createClient();

  // Detectar si viene de Google OAuth
  useEffect(() => {
    const provider = searchParams.get("provider");
    if (provider === "google") {
      // Ya debería tener sesión activa, capturar datos
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          const metadata = session.user.user_metadata;
          setData((prev) => ({
            ...prev,
            email: session.user.email || "",
            provider: "google",
            nombre: metadata?.given_name || "",
            apellido_paterno: metadata?.family_name || "",
            avatar_url: metadata?.avatar_url || metadata?.picture || "",
            avatar_tipo: metadata?.avatar_url ? "propio" : "predefinido",
          }));
          // Avanzar al paso 3 (perfil) o mantener donde va
          setPasoActual(3);
        }
      });
    }
  }, [searchParams]);

  const onUpdate = useCallback((partial: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  }, []);

  const irAlPaso = useCallback((paso: OnboardingStep) => {
    setPasoActual(paso);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleComplete = useCallback((username: string) => {
    router.push(`/${username}`);
  }, [router]);

  const handleError = useCallback((msg: string) => {
    setError(msg);
    setMostrarProcesando(false);
    // Determinar a qué paso volver según el tipo de error
    const msgLower = msg.toLowerCase();
    if (msgLower.includes("email") || msgLower.includes("registrado") || 
        msgLower.includes("password") || msgLower.includes("auth")) {
      setPasoActual(2); // Volver a credenciales
    } else if (msgLower.includes("username") || msgLower.includes("usuario")) {
      setPasoActual(1); // Volver a username
    } else {
      setPasoActual(4); // Volver a redes (error genérico)
    }
  }, []);

  // Si está procesando, mostrar pantalla de carga
  if (mostrarProcesando) {
    return (
      <div className="relative min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex flex-col p-6 md:p-12">
        <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none" />
        
        <header className="relative z-10 flex justify-end max-w-4xl mx-auto w-full mb-8">
          <ThemeToggle />
        </header>

        <main className="relative z-10 flex-1 flex items-center justify-center">
          <div className="max-w-md w-full">
            <PasoProcesando
              data={data}
              onComplete={handleComplete}
              onError={handleError}
            />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex flex-col p-6 md:p-12">
      {/* Fondo */}
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none animate-pulse duration-[5000ms]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none animate-pulse duration-[7000ms]" />

      <header className="relative z-10 flex justify-between items-center max-w-4xl mx-auto w-full mb-4">
        <button
          onClick={() => router.push("/")}
          className="group inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Salir
        </button>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-4">
        <div className="max-w-3xl w-full">
          {/* Indicador de pasos */}
          <StepIndicator stepActual={pasoActual} pasos={PASOS} />

          {/* Contenido del paso actual */}
          <div className="mt-8 transition-all duration-500 ease-[0.34,1.56,0.64,1]">
            {pasoActual === 1 && (
              <PasoUsername
                data={data}
                onUpdate={onUpdate}
                onNext={() => irAlPaso(2)}
              />
            )}

            {pasoActual === 2 && (
              <PasoCredenciales
                data={data}
                onUpdate={onUpdate}
                onNext={() => irAlPaso(3)}
                onBack={() => irAlPaso(1)}
              />
            )}

            {pasoActual === 3 && (
              <PasoPerfil
                data={data}
                onUpdate={onUpdate}
                onNext={() => irAlPaso(4)}
                onBack={() => irAlPaso(2)}
              />
            )}

            {pasoActual === 4 && (
              <PasoRedesSociales
                data={data}
                onUpdate={onUpdate}
                onNext={() => {
                  console.log("🟢 DATOS COMPLETOS DEL ONBOARDING (antes de procesar):");
                  console.log(JSON.parse(JSON.stringify({ ...data, password: "***" })));
                  console.log("📌 sexo_biologico:", data.sexo_biologico);
                  console.log("📌 genero:", data.genero);
                  console.log("📌 fecha_nacimiento:", data.fecha_nacimiento);
                  setMostrarProcesando(true);
                }}
                onBack={() => irAlPaso(3)}
              />
            )}
          </div>

          {/* Error general */}
          {error && (
            <div className="mt-4 max-w-md mx-auto px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center">
              {error}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={null}>
      <OnboardingForm />
    </Suspense>
  );
}

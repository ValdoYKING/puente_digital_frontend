// components/onboarding/PasoCredenciales.tsx
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { OnboardingData } from "@/types/onboarding";

interface PasoCredencialesProps {
  data: OnboardingData;
  onUpdate: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PasoCredenciales({ data, onUpdate, onNext, onBack }: PasoCredencialesProps) {
  const [email, setEmail] = useState(data.email);
  const [password, setPassword] = useState(data.password);
  const [cargandoGoogle, setCargandoGoogle] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();

  const handleGoogleLogin = async () => {
    setCargandoGoogle(true);
    setError("");

    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });

      if (oauthError) {
        setError(`Error con Google: ${oauthError.message}`);
        setCargandoGoogle(false);
      }
    } catch (err) {
      setError("Error al conectar con Google");
      setCargandoGoogle(false);
    }
  };

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const puedeContinuar = email.length > 0 && password.length >= 6 && emailValido;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="text-5xl mb-4 animate-float">🔐</div>
        <h2 className="text-2xl font-black tracking-tight text-zinc-100">
          Tus credenciales
        </h2>
        <p className="text-sm text-zinc-500 max-w-md mx-auto">
          Elige cómo quieres acceder a tu cuenta. Puedes usar email o tu cuenta de Google.
        </p>
      </div>

      <div className="max-w-md mx-auto space-y-5">
        {/* Botón Google */}
        <button
          onClick={handleGoogleLogin}
          disabled={cargandoGoogle}
          className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-white hover:bg-zinc-100 text-zinc-800 font-medium rounded-2xl border border-zinc-200 transition-all duration-300 hover:shadow-md active:scale-[0.98] cursor-pointer disabled:opacity-50"
        >
          {cargandoGoogle ? (
            <div className="w-5 h-5 border-2 border-zinc-400 border-t-blue-500 rounded-full animate-spin" />
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          )}
          <span>{cargandoGoogle ? "Conectando..." : "Continuar con Google"}</span>
        </button>

        {/* Divisor */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-zinc-800" />
          <span className="text-xs text-zinc-600 font-medium">O usa email</span>
          <div className="flex-1 h-px bg-zinc-800" />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">Correo electrónico</label>
          <input
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              onUpdate({ email: e.target.value });
            }}
            autoFocus
            className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm font-medium outline-none transition-all duration-300 text-zinc-200 placeholder-zinc-600"
          />
        </div>

        {/* Contraseña */}
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              onUpdate({ password: e.target.value });
            }}
            className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm font-medium outline-none transition-all duration-300 text-zinc-200 placeholder-zinc-600"
          />
          {password.length > 0 && password.length < 6 && (
            <p className="text-xs text-red-400 mt-1.5">Mínimo 6 caracteres</p>
          )}
          {password.length >= 8 && (
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="text-emerald-500 text-xs">✓</span>
              <span className="text-xs text-emerald-500">Contraseña segura</span>
            </div>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="max-w-md mx-auto px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center">
          {error}
        </div>
      )}

      {/* Botones */}
      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={onBack}
          className="px-8 py-4 bg-zinc-900/80 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-medium rounded-full transition-all duration-300 cursor-pointer"
        >
          ← Atrás
        </button>
        <button
          onClick={() => {
            onUpdate({ email, password, provider: "email" });
            onNext();
          }}
          disabled={!puedeContinuar}
          className="group relative px-10 py-4 bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-semibold rounded-full transition-all duration-500 ease-[0.34,1.56,0.64,1] disabled:scale-100 hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] disabled:shadow-none flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Continuar</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </div>
  );
}

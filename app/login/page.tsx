// app/login/page.tsx
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [modo, setModo] = useState<"login" | "recuperar">("login");
  const [mensajeExito, setMensajeExito] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setError("");

    try {
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        if (loginError.message.includes("Email not confirmed")) {
          setError("Por favor confirma tu correo electrónico antes de iniciar sesión.");
        } else if (loginError.message.includes("Invalid login credentials")) {
          setError("Correo o contraseña incorrectos.");
        } else {
          setError(loginError.message);
        }
        return;
      }

      if (data.user) {
        const username = data.user.user_metadata?.username;
        router.push(username ? `/${username}` : redirect);
      }
    } catch (err: any) {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  const handleGoogleLogin = async () => {
    setCargando(true);
    setError("");

    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (oauthError) {
        setError(`Error con Google: ${oauthError.message}`);
      }
    } catch (err) {
      setError("Error al conectar con Google");
    } finally {
      setCargando(false);
    }
  };

  const handleRecuperarPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setError("");

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      });

      if (resetError) {
        setError(resetError.message);
      } else {
        setMensajeExito("Te hemos enviado un correo para restablecer tu contraseña. Revisa tu bandeja de entrada.");
      }
    } catch (err: any) {
      setError("Error al enviar correo de recuperación.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex flex-col p-6 md:p-12">
      {/* Fondo con animaciones */}
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none animate-orb" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none animate-orb-slow" />

      <header className="relative z-10 flex justify-between items-center max-w-6xl mx-auto w-full mb-12">
        <button
          onClick={() => router.push("/")}
          className="group inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Inicio
        </button>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center stagger-children">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="text-center space-y-2 animate-fade-in-up">
            <div className="text-5xl mb-4 animate-float">🔐</div>
            <h1 className="text-3xl font-black tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              {modo === "login" ? "Iniciar sesión" : "Recuperar contraseña"}
            </h1>
            <p className="text-sm text-zinc-500">
              {modo === "login"
                ? "Accede a tu perfil de Puente Digital"
                : "Te enviaremos un enlace para restablecer tu contraseña"}
            </p>
          </div>

          {/* Mensaje de éxito */}
          {mensajeExito && (
            <div className="px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm text-center animate-scale-in">
              {mensajeExito}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center animate-shake">
              {error}
            </div>
          )}

          {modo === "login" ? (
            <>
              {/* Botón Google */}
              <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <button
                  onClick={handleGoogleLogin}
                  disabled={cargando}
                  className="group w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-white hover:bg-zinc-100 text-zinc-800 font-medium rounded-2xl border border-zinc-200 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 active:scale-[0.98] cursor-pointer disabled:opacity-50 hover:-translate-y-0.5"
                >
                  {cargando ? (
                    <div className="w-5 h-5 border-2 border-zinc-400 border-t-blue-500 rounded-full animate-spin" />
                  ) : (
                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                  )}
                  <span>{cargando ? "Conectando..." : "Continuar con Google"}</span>
                </button>
              </div>

              {/* Divisor */}
              <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
                <span className="text-xs text-zinc-600 font-medium">O con email</span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
              </div>

              {/* Formulario de login */}
              <form onSubmit={handleLogin} className="space-y-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Correo electrónico</label>
                  <div className="relative group">
                    <input
                      type="email"
                      placeholder="tu@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoFocus
                      className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm font-medium outline-none transition-all duration-300 text-zinc-200 placeholder-zinc-600 hover:border-zinc-700 focus:ring-2 focus:ring-purple-500/20 focus:scale-[1.01]"
                    />
                    {email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500 animate-scale-in">✓</span>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Contraseña</label>
                  <div className="relative group">
                    <input
                      type={mostrarPassword ? "text" : "password"}
                      placeholder="Tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm font-medium outline-none transition-all duration-300 text-zinc-200 placeholder-zinc-600 hover:border-zinc-700 focus:ring-2 focus:ring-purple-500/20 focus:scale-[1.01] pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setMostrarPassword(!mostrarPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer text-sm"
                      tabIndex={-1}
                    >
                      {mostrarPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="gradient"
                  size="lg"
                  className="w-full"
                  loading={cargando}
                  disabled={cargando || !email || !password}
                >
                  {cargando ? "" : "Iniciar sesión"}
                </Button>
              </form>

              {/* Enlaces */}
              <div className="flex flex-col items-center gap-2 text-sm animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <button
                  onClick={() => {
                    setModo("recuperar");
                    setError("");
                    setMensajeExito("");
                  }}
                  className="text-purple-400 hover:text-purple-300 transition-colors cursor-pointer hover:underline hover:underline-offset-4"
                >
                  ¿Olvidaste tu contraseña?
                </button>
                <p className="text-zinc-500">
                  ¿No tienes cuenta?{" "}
                  <button
                    onClick={() => router.push("/onboarding")}
                    className="text-purple-400 hover:text-purple-300 transition-colors cursor-pointer font-medium hover:underline hover:underline-offset-4 inline-flex items-center gap-1 group"
                  >
                    Crear una
                    <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </button>
                </p>
              </div>
            </>
          ) : (
            /* Modo recuperar contraseña */
            <form onSubmit={handleRecuperarPassword} className="space-y-4 animate-fade-in-up">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Correo electrónico</label>
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                    className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm font-medium outline-none transition-all duration-300 text-zinc-200 placeholder-zinc-600 hover:border-zinc-700 focus:ring-2 focus:ring-purple-500/20 focus:scale-[1.01]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full"
                loading={cargando}
                disabled={cargando || !email}
              >
                {cargando ? "" : "Enviar enlace de recuperación"}
              </Button>

              <div className="text-center">
                <button
                  onClick={() => {
                    setModo("login");
                    setError("");
                    setMensajeExito("");
                  }}
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors cursor-pointer hover:underline hover:underline-offset-4 inline-flex items-center gap-1 group"
                >
                  <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
                  Volver al inicio de sesión
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

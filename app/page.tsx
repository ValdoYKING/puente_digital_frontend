"use client";

import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setCargandoSesion(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setMenuAbierto(false);
    router.push("/");
  };

    return (
      <div className="relative min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex flex-col justify-between p-6 md:p-12">
        {/* 🌌 FONDO DINÁMICO MD3 */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none animate-pulse duration-[4000ms]" />
        <div className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] rounded-full bg-pink-500/5 blur-[100px] pointer-events-none animate-pulse duration-[5000ms]" />

                                {/* 🔝 HEADER */}
        <header className="relative z-30 flex w-full justify-between items-center max-w-6xl mx-auto">
          <div className="flex items-center gap-2 bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 px-4 py-2 rounded-full shadow-sm">
            <div className="w-3 h-3 rounded-full bg-purple-500 animate-ping" />
            <span className="text-xs font-semibold tracking-wide text-zinc-300">Puente Digital</span>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Menú de usuario si está autenticado */}
            {cargandoSesion ? (
              <div className="w-9 h-9 rounded-full bg-zinc-800 animate-pulse" />
            ) : user ? (
              <div className="relative inline-flex">
                <button
                  onClick={() => setMenuAbierto(!menuAbierto)}
                  className="flex items-center gap-2 bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 px-3 py-1.5 rounded-full hover:bg-zinc-800/50 transition-all cursor-pointer"
                  aria-expanded={menuAbierto}
                  aria-haspopup="menu"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
                    {(user.user_metadata?.nombre_completo || user.email || "U").charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-medium text-zinc-300 hidden sm:block max-w-[100px] truncate">
                    {user.user_metadata?.username || user.email?.split("@")[0] || "Usuario"}
                  </span>
                  <svg className={`w-3 h-3 text-zinc-500 transition-transform ${menuAbierto ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown - menú de usuario mejorado */}
                {menuAbierto && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMenuAbierto(false)} />
                    <div
                      className="absolute right-0 top-full mt-2 z-50 w-64 rounded-2xl bg-zinc-950 border border-zinc-700/70 shadow-2xl shadow-black/40"
                      role="menu"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Header con branding "Construye tu puente digital" */}
                      <div className="px-4 pt-3 pb-2 border-b border-zinc-800 bg-zinc-900">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-purple-500" />
                          <span className="text-[10px] font-semibold tracking-widest uppercase text-purple-400/70">
                            Puente Digital
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold shadow-lg shadow-purple-500/20 shrink-0">
                            {(user.user_metadata?.nombre_completo || user.email || "U").charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-zinc-100 truncate leading-tight">
                              {user.user_metadata?.nombre_completo || "Usuario"}
                            </p>
                            <p className="text-xs text-zinc-500 truncate flex items-center gap-1">
                              <span className="text-zinc-600">@</span>
                              {user.user_metadata?.username || user.email?.split("@")[0]}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-1.5 bg-zinc-950">
                        <button
                          onClick={() => { router.push(`/${user.user_metadata?.username}`); setMenuAbierto(false); }}
                          className="w-full flex items-center gap-3 px-3 py-3 text-sm text-zinc-300 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer group"
                        >
                          <span className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-base group-hover:bg-purple-500/15 group-hover:text-purple-400 transition-all">👤</span>
                          <span className="font-medium">Mi perfil</span>
                        </button>
                        <button
                          onClick={() => { router.push("/configuracion"); setMenuAbierto(false); }}
                          className="w-full flex items-center gap-3 px-3 py-3 text-sm text-zinc-300 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer group"
                        >
                          <span className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-base group-hover:bg-purple-500/15 group-hover:text-purple-400 transition-all">⚙️</span>
                          <span className="font-medium">Configuración</span>
                        </button>
                        <hr className="my-1 border-zinc-800" />
                        <button
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-3 px-3 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer group"
                        >
                          <span className="w-8 h-8 rounded-lg bg-red-500/5 flex items-center justify-center text-base group-hover:bg-red-500/15 transition-all">🚪</span>
                          <span className="font-medium">Cerrar sesión</span>
                        </button>
                      </div>
                      {/* Footer con eslogan */}
                      <div className="px-4 py-2 bg-zinc-900 border-t border-zinc-800">
                        <p className="text-[10px] text-zinc-500 text-center italic tracking-wide">
                          ✦ Construye tu puente digital ✦
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="flex items-center gap-2 bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 px-4 py-2 rounded-full hover:bg-zinc-800/50 transition-all text-xs font-medium text-zinc-300 cursor-pointer"
              >
                🔑 Iniciar sesión
              </button>
            )}
            <ThemeToggle />
          </div>
        </header>

        {/* 🎭 HERO SECTION */}
        <main className="relative z-10 max-w-4xl mx-auto text-center my-auto flex flex-col items-center justify-center gap-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter leading-none bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Construye tu{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-sky-400 bg-clip-text text-transparent">
                puente digital
              </span>
              <br />
              y conecta al instante.
            </h1>
            <p className="text-sm md:text-md text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
              Crea tu perfil interactivo en segundos. Elige qué redes compartir y genera interacciones únicas mediante QR dinámicos o tecnología NFC.
            </p>
          </div>

          {/* ⚡ BOTONES DE ACCIÓN */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
                        <button
              onClick={() => router.push("/onboarding")}
              className="group relative w-full sm:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-full transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Crear mi perfil</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
                        <div className="relative w-full sm:w-auto max-w-xs">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">@</span>
              <input
                type="text"
                placeholder="tu_usuario"
                readOnly
                className="w-full pl-8 pr-4 py-4 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-full text-sm font-medium outline-none transition-all text-zinc-200 cursor-pointer"
                onClick={() => router.push("/onboarding")}
              />
            </div>
          </div>

          {/* 📊 MINI STATS */}
          <div className="flex gap-8 text-center border border-zinc-800/40 bg-zinc-900/20 backdrop-blur-md px-6 py-3 rounded-full mt-2">
            <div>
              <span className="block text-md font-bold text-purple-400">1K+</span>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">Perfiles</span>
            </div>
            <div className="w-px bg-zinc-800" />
            <div>
              <span className="block text-md font-bold text-sky-400">500+</span>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">QRs</span>
            </div>
            <div className="w-px bg-zinc-800" />
            <div>
              <span className="block text-md font-bold text-emerald-400">99%</span>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">Satisf.</span>
            </div>
          </div>

          {/* 🍱 BENTO GRID ASIMÉTRICO */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-12 max-w-5xl text-left">
            {/* Tarjeta 1: Ancha */}
            <div className="md:col-span-2 group relative rounded-[32px] bg-zinc-900/40 border border-zinc-800/80 p-8 flex flex-col justify-between gap-6 transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.01] hover:bg-zinc-900/60 hover:border-purple-500/30">
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400 font-bold mb-4">👤</div>
                <h3 className="text-xl font-bold tracking-tight">Perfil único y centralizado</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">Agrupa tus redes en un solo ecosistema dinámico. Tú decides el diseño y qué se muestra.</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Instagram", "WhatsApp", "TikTok", "LinkedIn"].map((red) => (
                  <span key={red} className="px-3 py-1 bg-zinc-800/50 rounded-full text-xs font-medium border border-zinc-700/30 text-zinc-300">{red}</span>
                ))}
                <span className="px-3 py-1 bg-purple-500/10 rounded-full text-xs font-medium border border-purple-500/20 text-purple-300">+8 más</span>
              </div>
            </div>

            {/* Tarjeta 2: QR + NFC */}
            <div className="group relative rounded-[32px] bg-zinc-900/40 border border-zinc-800/80 p-8 flex flex-col justify-between transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.01] hover:bg-zinc-900/60 hover:border-sky-500/30">
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20 text-sky-400 font-bold mb-4 animate-bounce duration-[3000ms]">📱</div>
                <h3 className="text-xl font-bold tracking-tight">QR + NFC</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">Comparte sin contacto. Acerca tu tarjeta o tag NFC y transmite tus datos en un milisegundo.</p>
              </div>
              <span className="text-xs font-semibold text-sky-400 flex items-center gap-1 mt-4">
                Tecnología activa <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              </span>
            </div>

            {/* Tarjeta 3: Privacidad */}
            <div className="group relative rounded-[32px] bg-zinc-900/40 border border-zinc-800/80 p-8 flex flex-col justify-between transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.01] hover:bg-zinc-900/60 hover:border-emerald-500/30">
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 font-bold mb-4">🔒</div>
                <h3 className="text-xl font-bold tracking-tight">Tú controlas todo</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">Filtros de privacidad avanzados. Elige qué redes ocultar o mostrar dependiendo de con quién estés.</p>
              </div>
              <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full w-fit mt-4">Privacidad real</span>
            </div>

            {/* Tarjeta 4: Tips Ancha Abajo */}
            <div className="md:col-span-3 group relative rounded-[32px] bg-zinc-900/40 border border-zinc-800/80 p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.01] hover:bg-zinc-900/60 hover:border-pink-500/30">
              <div className="space-y-1 max-w-xl">
                <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <span className="text-pink-400">💡</span> Tips para socializar
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Accede a una biblioteca inteligente de consejos y dinámicas rompehielos para hacer conexiones más auténticas.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 bg-zinc-800/80 text-zinc-300 rounded-full text-xs font-medium border border-zinc-700/50">#Conversación</span>
                <span className="px-3 py-1.5 bg-zinc-800/80 text-zinc-300 rounded-full text-xs font-medium border border-zinc-700/50">#Networking</span>
              </div>
            </div>
          </div>
        </main>

        {/* 🗺️ FOOTER */}
        <footer className="relative z-10 w-full text-center text-xs text-zinc-600 mt-12 max-w-6xl mx-auto pt-6 border-t border-zinc-900">
          Puente Digital &copy; {new Date().getFullYear()} &mdash; Plataforma abierta de software libre. Desarrollada con Next.js y FastAPI.
                </footer>
      </div>
  );
}

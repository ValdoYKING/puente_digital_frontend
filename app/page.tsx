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
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeMode, setActiveMode] = useState<"social" | "professional" | "official">("social");
  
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

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setMenuAbierto(false);
    router.push("/");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0b0f19] font-sans text-zinc-100 flex flex-col justify-between p-6 md:p-12 transition-colors duration-1000 overflow-hidden">
      {/* 📊 BARRA DE PROGRESO SUPERIOR */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-cyan-450 via-emerald-400 to-pink-500 z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 🌌 FONDO DINÁMICO CON PSICOLOGÍA DE COLOR SEGÚN EL MODO ACTIVO */}
      <div className={`absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full blur-[130px] pointer-events-none transition-all duration-1000 ${
        activeMode === "social" ? "bg-pink-500/10" :
        activeMode === "professional" ? "bg-indigo-600/10" :
        "bg-emerald-500/10"
      }`} />
      
      <div className={`absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] rounded-full blur-[130px] pointer-events-none transition-all duration-1000 ${
        activeMode === "social" ? "bg-cyan-500/10" :
        activeMode === "professional" ? "bg-blue-600/10" :
        "bg-teal-500/10"
      }`} />

      <div className={`absolute top-[40%] left-[30%] w-[40vw] h-[40vw] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 ${
        activeMode === "social" ? "bg-purple-500/5" :
        activeMode === "professional" ? "bg-cyan-500/5" :
        "bg-green-500/5"
      }`} />

      {/* 🔝 HEADER */}
      <header className="relative z-30 flex w-full justify-between items-center max-w-6xl mx-auto">
        <div className="flex items-center gap-2 bg-zinc-950/60 backdrop-blur-md border border-zinc-800/50 px-4 py-2 rounded-full shadow-sm">
          <div className={`w-3 h-3 rounded-full animate-ping transition-all duration-1000 ${
            activeMode === "social" ? "bg-pink-500" :
            activeMode === "professional" ? "bg-cyan-400" :
            "bg-emerald-400"
          }`} />
          <span className="text-xs font-semibold tracking-wide text-zinc-300">Puente Digital</span>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Menú de usuario si está autenticado */}
          {cargandoSesion ? (
            <div className="w-9 h-9 rounded-full bg-zinc-850 animate-pulse" />
          ) : user ? (
            <div className="relative inline-flex">
              <button
                onClick={() => setMenuAbierto(!menuAbierto)}
                className="flex items-center gap-2 bg-zinc-950/60 backdrop-blur-md border border-zinc-800/50 px-3 py-1.5 rounded-full hover:bg-zinc-900/50 transition-all cursor-pointer"
                aria-expanded={menuAbierto}
                aria-haspopup="menu"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-xs font-bold text-zinc-950">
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
                    className="absolute right-0 top-full mt-2 z-50 w-64 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl shadow-black/60"
                    role="menu"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Header con branding "Construye tu puente digital" */}
                    <div className="px-4 pt-3 pb-2 border-b border-zinc-900 bg-zinc-900/80">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span className="text-[10px] font-semibold tracking-widest uppercase text-cyan-400/80">
                          Puente Digital
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-sm font-bold text-zinc-950 shadow-lg shadow-cyan-400/10 shrink-0">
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
                        className="w-full flex items-center gap-3 px-3 py-3 text-sm text-zinc-300 hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-base group-hover:bg-cyan-500/15 group-hover:text-cyan-400 transition-all">👤</span>
                        <span className="font-medium">Mi perfil</span>
                      </button>
                      <button
                        onClick={() => { router.push("/configuracion"); setMenuAbierto(false); }}
                        className="w-full flex items-center gap-3 px-3 py-3 text-sm text-zinc-300 hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-base group-hover:bg-cyan-500/15 group-hover:text-cyan-400 transition-all">⚙️</span>
                        <span className="font-medium">Configuración</span>
                      </button>
                      <hr className="my-1 border-zinc-900" />
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-3 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-red-500/5 flex items-center justify-center text-base group-hover:bg-red-500/15 transition-all">🚪</span>
                        <span className="font-medium">Cerrar sesión</span>
                      </button>
                    </div>
                    {/* Footer con eslogan */}
                    <div className="px-4 py-2 bg-zinc-900/80 border-t border-zinc-900">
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
              className="flex items-center gap-2 bg-zinc-950/60 backdrop-blur-md border border-zinc-800/50 px-4 py-2 rounded-full hover:bg-zinc-900/50 transition-all text-xs font-medium text-zinc-300 cursor-pointer animate-breathe"
            >
              🔑 Iniciar sesión
            </button>
          )}
          
          {/* El theme toggle se desvanece de la cabecera al hacer scroll */}
          <div className={`transition-all duration-550 transform ${scrolled ? 'opacity-0 scale-75 pointer-events-none w-0 overflow-hidden' : 'opacity-100 scale-100'}`}>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* 🎭 HERO SECTION */}
      <main className="relative z-10 max-w-4xl mx-auto text-center my-auto flex flex-col items-center justify-center gap-8 pt-12">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7.5xl font-black tracking-tighter leading-tight bg-gradient-to-b from-white via-zinc-150 to-zinc-400 bg-clip-text text-transparent">
            Toca. Conecta.
            <br />
            <span className={`bg-gradient-to-r transition-all duration-1000 bg-clip-text text-transparent ${
              activeMode === "social" ? "from-pink-400 via-cyan-400 to-purple-400" :
              activeMode === "professional" ? "from-blue-400 via-indigo-400 to-cyan-400" :
              "from-emerald-400 via-teal-400 to-cyan-400"
            }`}>
              Comparte tu mundo.
            </span>
          </h1>
          <p className="text-sm md:text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed px-4">
            Tu mundo social, profesional y oficial en un solo toque físico. La forma más fresca y rápida de intercambiar redes, hacer amigos y conectar en persona.
          </p>
        </div>

        {/* ⚡ BOTONES DE ACCIÓN */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4">
          <button
            onClick={() => router.push("/onboarding")}
            className={`group relative w-full sm:w-auto px-8 py-4 text-zinc-950 font-bold rounded-full transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-105 flex items-center justify-center gap-2 cursor-pointer border ${
              activeMode === "social" ? "bg-pink-500 hover:bg-pink-400 border-pink-400/20 hover:shadow-[0_0_30px_rgba(244,63,94,0.5)]" :
              activeMode === "professional" ? "bg-cyan-400 hover:bg-cyan-300 border-cyan-300/20 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]" :
              "bg-emerald-500 hover:bg-emerald-400 border-emerald-400/20 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            }`}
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
              className={`w-full pl-8 pr-4 py-4 bg-zinc-900/40 backdrop-blur-md border rounded-full text-sm font-medium outline-none transition-all text-zinc-200 cursor-pointer hover:border-zinc-700/60 ${
                activeMode === "social" ? "focus:border-pink-500 focus:ring-1 focus:ring-pink-500" :
                activeMode === "professional" ? "focus:border-cyan-450 focus:ring-1 focus:ring-cyan-450" :
                "focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              }`}
              onClick={() => router.push("/onboarding")}
            />
          </div>
        </div>

        {/* SHOWCASE INTERACTIVO DE 3 MODOS */}
        <div className="w-full max-w-md mx-auto space-y-6 px-4 pt-4">
          {/* Tabs Selector */}
          <div className="flex gap-2 p-1.5 bg-zinc-950/60 border border-zinc-900 rounded-full w-full select-none">
            {(["social", "professional", "official"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activeMode === mode
                    ? mode === "social"
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/10"
                      : mode === "professional"
                      ? "bg-cyan-400 text-zinc-950 shadow-lg shadow-cyan-450/20 font-bold"
                      : "bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20 font-bold"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {mode === "social" ? "🌸 Social" : mode === "professional" ? "💼 Profesional" : "🛡️ Oficial"}
              </button>
            ))}
          </div>

          {/* Tarjeta de Mockup de Perfil */}
          <div className={`w-full bg-zinc-950/80 border border-zinc-800/80 rounded-[32px] p-6 transition-all duration-500 ease-[0.34,1.56,0.64,1] relative overflow-hidden text-left ${
            activeMode === "social" ? "glow-pink border-pink-500/20" :
            activeMode === "professional" ? "glow-cyan border-cyan-450/20" :
            "glow-emerald border-emerald-500/20"
          }`}>
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none transition-all duration-1000 ${
              activeMode === "social" ? "bg-pink-500/10" :
              activeMode === "professional" ? "bg-cyan-450/10" :
              "bg-emerald-500/10"
            }`} />

            <div className="flex flex-col items-center gap-4 text-center">
              {/* Avatar con borde de color dinámico */}
              <div className={`w-20 h-20 rounded-full p-1 transition-all duration-500 bg-gradient-to-br ${
                activeMode === "social" ? "from-pink-500 to-purple-500" :
                activeMode === "professional" ? "from-cyan-400 to-blue-500" :
                "from-emerald-500 to-teal-400"
              }`}>
                <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-3xl select-none">
                  {activeMode === "social" ? "👾" : activeMode === "professional" ? "👔" : "🛡️"}
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-lg text-zinc-150 transition-all duration-300">
                  {activeMode === "social" ? "Alex Rivera" : activeMode === "professional" ? "Ing. Alejandro Rivera" : "Puente Digital S.A.S."}
                </h4>
                <p className="text-xs text-zinc-500">
                  {activeMode === "social" ? "@alex_social" : activeMode === "professional" ? "@alex.dev" : "@puentedigital"}
                </p>
              </div>

              {/* Burbuja de Estado */}
              <div className="bg-zinc-900/60 border border-zinc-850 px-4 py-1 rounded-full text-[11px] text-zinc-300 select-none">
                {activeMode === "social" ? "🎸 Festival Vibez! ✨" : activeMode === "professional" ? "💻 Abierto a contratos React/Node" : "🏢 Soluciones de ID Contactless"}
              </div>

              {/* Enlaces Simulados */}
              <div className="w-full space-y-2 mt-2">
                {activeMode === "social" && (
                  <>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-pink-500/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-pink-400 text-lg">📸</span> <span className="flex-1 text-left text-zinc-300">Instagram</span> <span className="text-zinc-500">→</span>
                    </div>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-cyan-400/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-cyan-400 text-lg">🎵</span> <span className="flex-1 text-left text-zinc-300">TikTok</span> <span className="text-zinc-500">→</span>
                    </div>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-purple-500/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-purple-400 text-lg">🎮</span> <span className="flex-1 text-left text-zinc-300">Discord</span> <span className="text-zinc-500">→</span>
                    </div>
                  </>
                )}
                {activeMode === "professional" && (
                  <>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-blue-400/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-blue-450 text-lg">💼</span> <span className="flex-1 text-left text-zinc-300">LinkedIn</span> <span className="text-zinc-500">→</span>
                    </div>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-500/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-zinc-200 text-lg">🐙</span> <span className="flex-1 text-left text-zinc-300">GitHub</span> <span className="text-zinc-500">→</span>
                    </div>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-cyan-400/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-cyan-400 text-lg">📂</span> <span className="flex-1 text-left text-zinc-300">Portafolio Web</span> <span className="text-zinc-500">→</span>
                    </div>
                  </>
                )}
                {activeMode === "official" && (
                  <>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-emerald-500/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-emerald-400 text-lg">📞</span> <span className="flex-1 text-left text-zinc-300">Teléfono Corporativo</span> <span className="text-zinc-500">→</span>
                    </div>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-teal-400/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-teal-400 text-lg">💬</span> <span className="flex-1 text-left text-zinc-300">WhatsApp Business</span> <span className="text-zinc-500">→</span>
                    </div>
                    <div className="flex items-center gap-3 w-full px-4 py-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-500/30 rounded-2xl text-xs font-semibold transition-all duration-300">
                      <span className="text-zinc-400 text-lg">📄</span> <span className="flex-1 text-left text-zinc-300">Dossier Comercial PDF</span> <span className="text-zinc-500">→</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 🍱 BENTO GRID REESTRUCTURADO CON TEXTOS DEL USUARIO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-16 max-w-5xl text-left relative z-10">
          
          {/* Tarjeta 1: Tu perfil, tu estilo */}
          <div className={`group relative rounded-[32px] bg-zinc-900/20 border border-zinc-800/60 p-8 flex flex-col justify-between transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.02] hover:bg-zinc-900/40 hover:border-pink-500/30 ${
            activeMode === "social" ? "border-pink-500/20 shadow-[0_0_30px_rgba(244,63,94,0.05)] bg-zinc-900/30" : ""
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20 text-pink-400 font-bold select-none">
                🎨
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold tracking-tight text-zinc-100">Tu perfil, tu estilo</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  Agrupa tus redes en un solo ecosistema dinámico. Tú decides el diseño y qué se muestra.
                </p>
              </div>
            </div>
            <span className="text-xs bg-pink-500/10 border border-pink-500/20 text-pink-400 px-3 py-1 rounded-full w-fit mt-8 font-semibold select-none">
              Diseño dinámico
            </span>
          </div>

          {/* Tarjeta 2: Seguridad */}
          <div className={`group relative rounded-[32px] bg-zinc-900/20 border border-zinc-800/60 p-8 flex flex-col justify-between transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.02] hover:bg-zinc-900/40 hover:border-cyan-500/30 ${
            activeMode === "professional" ? "border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.05)] bg-zinc-900/30" : ""
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400 font-bold select-none">
                🔒
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold tracking-tight text-zinc-100">Seguridad activa</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  Usa tu celular para compartir tus medios sociales con otra persona de manera física, solo una persona puede usar un nuevo enlace de conexión.
                </p>
              </div>
            </div>
            <span className="text-xs bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full w-fit mt-8 font-semibold select-none">
              Conexión única
            </span>
          </div>

          {/* Tarjeta 3: Tips */}
          <div className={`group relative rounded-[32px] bg-zinc-900/20 border border-zinc-800/60 p-8 flex flex-col justify-between transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:scale-[1.02] hover:bg-zinc-900/40 hover:border-emerald-500/30 ${
            activeMode === "official" ? "border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.05)] bg-zinc-900/30" : ""
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 font-bold select-none">
                💡
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold tracking-tight text-zinc-100">Tips de Interacción</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  Una zona en la cual encontrarás diversos tips para poder inicializar una nueva interacción con más personas.
                </p>
              </div>
            </div>
            <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full w-fit mt-8 font-semibold select-none">
              Social Rompehielos
            </span>
          </div>

        </div>
      </main>

      {/* 🗺️ FOOTER */}
      <footer className="relative z-10 w-full text-center text-xs text-zinc-600 mt-16 max-w-6xl mx-auto pt-6 border-t border-zinc-900">
        Puente Digital &copy; {new Date().getFullYear()} &mdash; Plataforma abierta de software libre. Desarrollada con Next.js y FastAPI.
      </footer>

      {/* 🖥️ BOTÓN FLOTANTE DE TEMA (APARECE AL HACER SCROLL) */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-500 transform ${
        scrolled ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-75 translate-y-10 pointer-events-none"
      }`}>
        <ThemeToggle floating={true} />
      </div>
    </div>
  );
}

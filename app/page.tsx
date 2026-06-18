"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useRouter } from "next/navigation";

type Paso = "bienvenida" | "formulario";

type RedSocial = {
  nombre: string;
  icono: string;
  placeholder: string;
};

const redesDisponibles: RedSocial[] = [
  { nombre: "instagram", icono: "📸", placeholder: "@tu_usuario" },
  { nombre: "facebook", icono: "👤", placeholder: "tu.perfil" },
  { nombre: "twitter", icono: "🐦", placeholder: "@tu_usuario" },
  { nombre: "tiktok", icono: "🎵", placeholder: "@tu_usuario" },
  { nombre: "whatsapp", icono: "📱", placeholder: "+52 123 456 7890" },
  { nombre: "telegram", icono: "✈️", placeholder: "@tu_usuario" },
  { nombre: "linkedin", icono: "💼", placeholder: "tu-perfil" },
  { nombre: "youtube", icono: "▶️", placeholder: "@tu_canal" },
  { nombre: "github", icono: "💻", placeholder: "tu_usuario" },
  { nombre: "discord", icono: "🎮", placeholder: "usuario#0000" },
  { nombre: "snapchat", icono: "👻", placeholder: "tu_usuario" },
  { nombre: "spotify", icono: "🎧", placeholder: "tu_usuario" },
];

export default function Home() {
    const [paso, setPaso] = useState<Paso>("bienvenida");
  const [cargando, setCargando] = useState(false);
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    nombre_completo: "",
    avatar_url: "",
  });

  const [redes, setRedes] = useState<Record<string, string>>({});
  const [redSeleccionada, setRedSeleccionada] = useState<string>("");
  const [valorRed, setValorRed] = useState("");

  const agregarRed = () => {
    if (redSeleccionada && valorRed.trim()) {
      setRedes((prev) => ({ ...prev, [redSeleccionada]: valorRed.trim() }));
      setRedSeleccionada("");
      setValorRed("");
    }
  };

  const eliminarRed = (nombre: string) => {
    const nuevas = { ...redes };
    delete nuevas[nombre];
    setRedes(nuevas);
  };

  const handleSubmit = async () => {
    if (!form.username || !form.nombre_completo) return;
    setCargando(true);
    await new Promise((r) => setTimeout(r, 1000));
    sessionStorage.setItem(
      "puente-perfil-temporal",
      JSON.stringify({
        ...form,
        redes_sociales: redes,
        configuracion_perfil: {
          tema: "system",
          privacidad_redes: Object.fromEntries(
            Object.keys(redes).map((r) => [r, true])
          ),
        },
      })
    );
    setCargando(false);
    router.push(`/${form.username}`);
  };

  if (paso === "bienvenida") {
    return (
      <div className="relative min-h-screen w-full overflow-hidden bg-[#09090b] font-sans text-zinc-100 flex flex-col justify-between p-6 md:p-12">
        {/* 🌌 FONDO DINÁMICO MD3 */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none animate-pulse duration-[4000ms]" />
        <div className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] rounded-full bg-pink-500/5 blur-[100px] pointer-events-none animate-pulse duration-[5000ms]" />

        {/* 🔝 HEADER */}
        <header className="relative z-10 flex w-full justify-between items-center max-w-6xl mx-auto">
          <div className="flex items-center gap-2 bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 px-4 py-2 rounded-full shadow-sm">
            <div className="w-3 h-3 rounded-full bg-purple-500 animate-ping" />
            <span className="text-xs font-semibold tracking-wide text-zinc-300">Puente Digital</span>
          </div>
          <ThemeToggle />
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
              onClick={() => setPaso("formulario")}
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
                onClick={() => setPaso("formulario")}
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

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#09090b] font-sans text-zinc-100 flex flex-col p-6 md:p-12">
      {/* Fondo */}
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none animate-pulse duration-[5000ms]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none animate-pulse duration-[7000ms]" />

      <header className="relative z-10 flex justify-between items-center max-w-6xl mx-auto w-full mb-8">
        <button
          onClick={() => setPaso("bienvenida")}
          className="group inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver
        </button>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tighter bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Crea tu{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-sky-400 bg-clip-text text-transparent">
                perfil digital
              </span>
            </h1>
            <p className="text-sm text-zinc-500">Completa tus datos y elige qué redes compartir</p>
          </div>

          {/* Datos personales */}
          <div className="group rounded-[32px] bg-zinc-900/40 border border-zinc-800/80 p-7 sm:p-9 transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:bg-zinc-900/60 hover:border-purple-500/30 hover:shadow-[0_0_40px_-12px_rgba(147,51,234,0.15)]">
            <div className="mb-6">
              <h3 className="text-lg font-bold tracking-tight text-zinc-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-sm">👤</span>
                Datos personales
              </h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">Nombre de usuario</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">@</span>
                  <input
                    type="text"
                    placeholder="tu_usuario"
                    value={form.username}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""),
                      }))
                    }
                    className="w-full pl-8 pr-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-full text-sm font-medium outline-none transition-all text-zinc-200 placeholder-zinc-500"
                  />
                </div>
                {form.username && (
                  <p className="text-xs text-zinc-500 mt-1.5">
                    Tu perfil será visible en:{" "}
                    <span className="text-purple-400 font-mono">/{form.username}</span>
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">Nombre completo</label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={form.nombre_completo}
                  onChange={(e) => setForm((f) => ({ ...f, nombre_completo: e.target.value }))}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-full text-sm font-medium outline-none transition-all text-zinc-200 placeholder-zinc-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  URL de avatar <span className="text-zinc-600 font-normal">(opcional)</span>
                </label>
                <input
                  type="text"
                  placeholder="https://ejemplo.com/avatar.jpg"
                  value={form.avatar_url}
                  onChange={(e) => setForm((f) => ({ ...f, avatar_url: e.target.value }))}
                  className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-full text-sm font-medium outline-none transition-all text-zinc-200 placeholder-zinc-500"
                />
              </div>
            </div>
          </div>

          {/* Redes sociales */}
          <div className="group rounded-[32px] bg-zinc-900/40 border border-zinc-800/80 p-7 sm:p-9 transition-all duration-500 ease-[0.34,1.56,0.64,1] hover:bg-zinc-900/60 hover:border-purple-500/30 hover:shadow-[0_0_40px_-12px_rgba(147,51,234,0.15)]">
            <div className="mb-6">
              <h3 className="text-lg font-bold tracking-tight text-zinc-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sm">🔗</span>
                Redes sociales
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {redesDisponibles.map((red) => (
                  <button
                    key={red.nombre}
                    onClick={() => setRedSeleccionada(red.nombre)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ease-[0.34,1.56,0.64,1] cursor-pointer ${
                      redSeleccionada === red.nombre
                        ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
                        : redes[red.nombre]
                        ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        : "bg-zinc-800/50 text-zinc-400 border border-zinc-700/30 hover:bg-zinc-700/50 hover:text-zinc-200"
                    }`}
                  >
                    {red.icono} {red.nombre}
                  </button>
                ))}
              </div>

              {redSeleccionada && !redes[redSeleccionada] && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={redesDisponibles.find((r) => r.nombre === redSeleccionada)?.placeholder || "Valor"}
                    value={valorRed}
                    onChange={(e) => setValorRed(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && agregarRed()}
                    className="flex-1 px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-full text-sm font-medium outline-none transition-all text-zinc-200 placeholder-zinc-500"
                  />
                  <button
                    onClick={agregarRed}
                    className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm shadow-md shadow-purple-600/20 transition-all duration-300 ease-[0.34,1.56,0.64,1] active:scale-95 cursor-pointer"
                  >
                    Agregar
                  </button>
                </div>
              )}

              {Object.keys(redes).length > 0 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-zinc-500 font-medium">Tus redes agregadas:</p>
                  {Object.entries(redes).map(([nombre, valor]) => (
                    <div key={nombre} className="flex items-center justify-between px-4 py-3 rounded-full bg-zinc-800/30 border border-zinc-800/40">
                      <div className="flex items-center gap-2">
                        <span>{redesDisponibles.find((r) => r.nombre === nombre)?.icono || "🔗"}</span>
                        <span className="text-sm font-medium text-zinc-300 capitalize">{nombre}:</span>
                        <span className="text-sm text-zinc-500">{valor}</span>
                      </div>
                      <button onClick={() => eliminarRed(nombre)} className="text-red-400/60 hover:text-red-400 text-sm cursor-pointer transition-colors">
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Botón submit */}
          <button
            className="w-full relative group overflow-hidden rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-4 shadow-[0_0_30px_-6px_rgba(147,51,234,0.5)] hover:shadow-[0_0_50px_-4px_rgba(147,51,234,0.8)] transition-all duration-500 ease-[0.34,1.56,0.64,1] active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!form.username || !form.nombre_completo || cargando}
            onClick={handleSubmit}
          >
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              {cargando ? "Creando perfil..." : "✨ Crear mi perfil digital"}
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}

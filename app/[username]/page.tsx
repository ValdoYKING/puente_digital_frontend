"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { ProfileHeader } from "@/components/profile/profileHeader";
import { SocialLinks } from "@/components/profile/socialLinks";
import { TipsSection } from "@/components/profile/tipsSection";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { usuarioService } from "@/services/usuarioService";
import type { UsuarioPerfil } from "@/types";

type Vista = "perfil" | "tips" | "qr";

export default function PerfilPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const router = useRouter();
  const [usuario, setUsuario] = useState<UsuarioPerfil | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [vista, setVista] = useState<Vista>("perfil");
  const [qrGenerado, setQrGenerado] = useState<string | null>(null);
  const [qrCargando, setQrCargando] = useState(false);
  const [escanearMsg, setEscanearMsg] = useState<string | null>(null);
  const [yaEscaneado, setYaEscaneado] = useState(false);
  const [privacidad, setPrivacidad] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Intentar cargar desde API
    usuarioService
      .getPerfil(username)
      .then((data) => {
        if (data) {
          setUsuario(data as UsuarioPerfil);
          setPrivacidad(
            data.configuracion_perfil?.privacidad_redes || {}
          );
        } else {
          // Fallback: perfil temporal desde sessionStorage
          const temp = sessionStorage.getItem("puente-perfil-temporal");
          if (temp) {
            const parsed = JSON.parse(temp);
            if (parsed.username === username) {
              setUsuario({
                id: "temp-id",
                username: parsed.username,
                nombre_completo: parsed.nombre_completo,
                avatar_url: parsed.avatar_url || null,
                redes_sociales: parsed.redes_sociales || {},
                configuracion_perfil: parsed.configuracion_perfil || {
                  tema: "system",
                  privacidad_redes: {},
                },
              });
              setPrivacidad(
                parsed.configuracion_perfil?.privacidad_redes || {}
              );
            } else {
              setError(true);
            }
          } else {
            setError(true);
          }
        }
      })
      .catch(() => setError(true))
      .finally(() => setCargando(false));

    // Verificar si este dispositivo ya escaneó este perfil
    const escaneados = JSON.parse(
      localStorage.getItem("puente-escaneados") || "[]"
    );
    if (escaneados.includes(username)) {
      setYaEscaneado(true);
    }
  }, [username]);

  const handleGenerarQR = async () => {
    if (!usuario) return;
    setQrCargando(true);
    setVista("qr");

    // En producción: llamar a usuarioService.generarQR(usuario.id, "QR")
    await new Promise((r) => setTimeout(r, 800));

    const qrData = `${window.location.origin}/${usuario.username}?scan=true`;
    setQrGenerado(qrData);
    setQrCargando(false);
  };

  const handleSimularEscaneo = () => {
    // Marcar como escaneado en este dispositivo (firma digital)
    const escaneados = JSON.parse(
      localStorage.getItem("puente-escaneados") || "[]"
    );
    if (!escaneados.includes(username)) {
      escaneados.push(username);
      localStorage.setItem("puente-escaneados", JSON.stringify(escaneados));
    }
    setYaEscaneado(true);
    setEscanearMsg(
      "✅ Has escaneado este perfil correctamente. La firma se ha guardado en tu dispositivo."
    );
    setTimeout(() => setEscanearMsg(null), 4000);
  };

  // Estado de carga
  if (cargando) {
    return (
      <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-white dark:bg-zinc-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full skeleton"></div>
          <div className="h-5 w-40 rounded skeleton"></div>
          <div className="h-3 w-24 rounded skeleton"></div>
        </div>
      </div>
    );
  }

  // Error: usuario no encontrado
  if (error || !usuario) {
    return (
      <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-white dark:bg-zinc-950 px-6">
        <div className="text-center max-w-md space-y-4 animate-fade-in-up">
          <p className="text-6xl animate-float">🔍</p>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            Perfil no encontrado
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            No encontramos a <strong className="text-violet-500">@{username}</strong>. El enlace podría ser
            incorrecto o la persona aún no tiene un perfil en Puente Digital.
          </p>
          <Button
            variant="outline"
            onClick={() => router.push("/")}
            className="hover:scale-105 transition-transform"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span> Crear mi perfil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Header */}
      <header className="flex justify-between items-center p-4 border-b border-zinc-100 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/")}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            <svg className="w-4 h-4 text-zinc-600 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-lg">🌉</span>
            <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
              Puente Digital
            </span>
          </div>
        </div>
        <ThemeToggle />
      </header>

      {/* Mensaje de escaneo */}
      {escanearMsg && (
        <div className="mx-4 mt-4 mb-0 p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-sm text-center animate-slide-down">
          {escanearMsg}
        </div>
      )}

      <main className="flex-1 flex flex-col items-center px-4 py-6">
        <div className="max-w-md w-full space-y-6 stagger-children">
          {/* Navegación de vistas */}
          <div className="flex bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl p-1 border border-zinc-200 dark:border-zinc-700/50 shadow-inner">
            {[
              { id: "perfil" as Vista, label: "Perfil", icon: "👤" },
              { id: "qr" as Vista, label: "QR", icon: "📱" },
              { id: "tips" as Vista, label: "Tips", icon: "💡" },
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setVista(v.id)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ease-[0.34,1.56,0.64,1] cursor-pointer select-none ${
                  vista === v.id
                    ? "bg-white dark:bg-zinc-700 shadow-sm text-violet-600 dark:text-violet-400 scale-[1.02]"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:scale-105"
                }`}
              >
                <span className="mr-1.5">{v.icon}</span>
                {v.label}
              </button>
            ))}
          </div>

          {/* Vista: Perfil */}
          {vista === "perfil" && (
            <>
              <ProfileHeader usuario={usuario} />

              <Card hover>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>
                      <span className="mr-2">🔗</span>
                      Redes sociales
                    </CardTitle>
                    {Object.keys(privacidad).filter((k) => privacidad[k] === false).length >
                      0 && (
                      <span className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 px-2 py-1 rounded-full">
                        {Object.keys(privacidad).filter((k) => privacidad[k] !== false).length}{" "}
                        visible(s)
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <SocialLinks
                    usuario={usuario}
                    soloVisibles={true}
                    privacidad={privacidad}
                  />
                </CardContent>
              </Card>

              {/* Botón para generar QR */}
              <Button
                size="lg"
                variant="gradient"
                className="w-full"
                onClick={handleGenerarQR}
                loading={qrCargando}
              >
                {qrCargando ? "" : "📱 Generar código QR"}
              </Button>

              {/* Ya escaneado */}
              {yaEscaneado && (
                <div className="text-center text-xs text-emerald-500 dark:text-emerald-400 animate-fade-in bg-emerald-50 dark:bg-emerald-500/5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-500/10">
                  ✅ Ya escaneaste este perfil anteriormente
                </div>
              )}

              {/* Botón de simular escaneo (solo para pruebas) */}
              {!yaEscaneado && (
                <div className="text-center">
                  <button
                    onClick={handleSimularEscaneo}
                    className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 underline underline-offset-4 cursor-pointer transition-colors"
                  >
                    Simular escaneo (firma digital)
                  </button>
                </div>
              )}
            </>
          )}

          {/* Vista: QR */}
          {vista === "qr" && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="text-center">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                  📱 Tu código QR
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Escanea para compartir tu perfil
                </p>
              </div>

              <Card hover className="overflow-hidden">
                <CardContent className="flex flex-col items-center py-8">
                  {qrGenerado ? (
                    <>
                      {/* QR Simulado */}
                      <div className="w-48 h-48 bg-white dark:bg-zinc-800 rounded-2xl p-4 border-2 border-violet-500/30 flex items-center justify-center shadow-lg shadow-violet-500/5 animate-scale-in">
                        <div className="w-full h-full relative">
                          {/* QR placeholder visual */}
                          <div className="grid grid-cols-5 gap-1 w-full h-full">
                            {Array.from({ length: 25 }).map((_, i) => (
                              <div
                                key={i}
                                className={`rounded-sm transition-all duration-300 ${
                                  Math.random() > 0.5
                                    ? "bg-zinc-900 dark:bg-white"
                                    : "bg-transparent"
                                }`}
                              />
                            ))}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-10 h-10 bg-white dark:bg-zinc-800 rounded-lg flex items-center justify-center text-lg shadow-sm">
                              🌉
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Modo NFC */}
                      <div className="mt-6 text-center">
                        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                          También disponible vía NFC
                        </p>
                        <p className="text-xs text-zinc-400 mt-1">
                          Acerca tu dispositivo para compartir el enlace
                        </p>
                      </div>

                      {/* Privacidad en QR */}
                      <div className="mt-6 w-full">
                        <p className="text-xs text-zinc-400 mb-2 text-center">
                          Redes visibles en este QR:
                        </p>
                        <div className="flex flex-wrap justify-center gap-1">
                          {Object.entries(usuario.redes_sociales)
                            .filter(
                              ([red]) => privacidad[red] !== false
                            )
                            .map(([red]) => (
                              <span
                                key={red}
                                className="px-2 py-0.5 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-xs hover:scale-105 transition-transform"
                              >
                                {red}
                              </span>
                            ))}
                        </div>
                      </div>

                      <div className="flex gap-3 mt-6">
                        <Button
                          variant="outline"
                          onClick={async () => {
                            if (qrGenerado) {
                              await navigator.clipboard.writeText(qrGenerado);
                              setEscanearMsg("✅ ¡Enlace copiado al portapapeles!");
                              setTimeout(() => setEscanearMsg(null), 3000);
                            }
                          }}
                        >
                          📋 Copiar enlace
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => {
                            setVista("perfil");
                          }}
                        >
                          ← Volver
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-zinc-400">
                      <p className="text-lg mb-2 animate-float">📱</p>
                      <p className="text-sm mb-4">
                        Generando código QR...
                      </p>
                      <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Vista: Tips */}
          {vista === "tips" && <TipsSection />}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-zinc-400 border-t border-zinc-100 dark:border-zinc-800/50">
        <p>
          🌉 Puente Digital &copy; {new Date().getFullYear()} —{" "}
          <span className="text-violet-500">@{usuario.username}</span>
        </p>
      </footer>
    </div>
  );
}

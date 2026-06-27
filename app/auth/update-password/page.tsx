// app/auth/update-password/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function UpdatePasswordPage() {
  const router = useRouter();
  const supabase = createClient();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);

  useEffect(() => {
    // Verificar que tenemos una sesión válida (viene del email de recuperación)
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login?error=sesion_invalida");
      }
    });
  }, [router, supabase]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setError("");

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      setCargando(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      setCargando(false);
      return;
    }

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        setExito(true);
        setTimeout(() => router.push("/login"), 2000);
      }
    } catch (err: any) {
      setError("Error al actualizar la contraseña");
    } finally {
      setCargando(false);
    }
  };

  if (exito) {
    return (
      <div className="relative min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <div className="text-5xl">✅</div>
          <h1 className="text-2xl font-bold">Contraseña actualizada</h1>
          <p className="text-zinc-500">Redirigiendo al inicio de sesión...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="text-5xl mb-4">🔑</div>
          <h1 className="text-2xl font-black">Nueva contraseña</h1>
          <p className="text-sm text-zinc-500">Elige una nueva contraseña para tu cuenta</p>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleUpdatePassword} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Nueva contraseña</label>
            <input
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm outline-none transition-all text-zinc-200 placeholder-zinc-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Confirmar contraseña</label>
            <input
              type="password"
              placeholder="Repite la contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3.5 bg-zinc-900/80 border-2 border-zinc-800 focus:border-purple-500 rounded-2xl text-sm outline-none transition-all text-zinc-200 placeholder-zinc-600"
            />
          </div>
          <button
            type="submit"
            disabled={cargando || !password || !confirmPassword}
            className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-semibold rounded-2xl transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            {cargando ? "Actualizando..." : "Actualizar contraseña"}
          </button>
        </form>
      </div>
    </div>
  );
}

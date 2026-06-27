// components/onboarding/PasoPerfil.tsx
"use client";

import { useState, useRef } from "react";
import type { OnboardingData } from "@/types/onboarding";
import { AVATARES_PREDEFINIDOS, GENEROS, SEXOS } from "@/types/onboarding";

interface PasoPerfilProps {
  data: OnboardingData;
  onUpdate: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PasoPerfil({ data, onUpdate, onNext, onBack }: PasoPerfilProps) {
  const [nombre, setNombre] = useState(data.nombre);
  const [apellidoPaterno, setApellidoPaterno] = useState(data.apellido_paterno);
  const [apellidoMaterno, setApellidoMaterno] = useState(data.apellido_materno);
  const [genero, setGenero] = useState(data.genero);
  const [sexoBiologico, setSexoBiologico] = useState(data.sexo_biologico);
  const [fechaNacimiento, setFechaNacimiento] = useState(data.fecha_nacimiento);
  const [avatarSeleccionado, setAvatarSeleccionado] = useState(data.avatar_url);
  const [avatarTipo, setAvatarTipo] = useState<"predefinido" | "propio">(data.avatar_tipo);
  const [imagenPreview, setImagenPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const nombreCompleto = [nombre, apellidoPaterno, apellidoMaterno]
    .filter(Boolean)
    .join(" ");

  const puedeContinuar = nombre.length > 0 && apellidoPaterno.length > 0 && fechaNacimiento.length > 0;

  const handleSubirImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar tamaño (máx 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("La imagen no puede superar los 2MB");
      return;
    }

    // Validar tipo
    if (!file.type.startsWith("image/")) {
      alert("Solo se permiten imágenes");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setImagenPreview(url);
      setAvatarSeleccionado(url);
      onUpdate({ avatar_url: url, avatar_tipo: "propio" });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="text-5xl mb-4 animate-float">📋</div>
        <h2 className="text-2xl font-black tracking-tight text-zinc-100">
          Tus datos de perfil
        </h2>
        <p className="text-sm text-zinc-500 max-w-md mx-auto">
          Cuéntanos un poco sobre ti. Estos datos serán visibles en tu perfil público.
        </p>
        {data.username && (
          <p className="text-sm text-purple-400 font-mono">
            @{data.username}
          </p>
        )}
      </div>

      <div className="max-w-lg mx-auto space-y-6">
        {/* AVATAR */}
        <div className="group rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6 space-y-4">
          <h3 className="text-sm font-bold text-zinc-300">Avatar de perfil</h3>

          {/* Preview del avatar */}
          <div className="flex justify-center">
            {avatarSeleccionado && avatarTipo === "propio" ? (
              <img
                src={imagenPreview || avatarSeleccionado}
                alt="Avatar"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-purple-500/30"
              />
            ) : avatarSeleccionado && avatarTipo === "predefinido" ? (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center ring-4 ring-purple-500/30 text-4xl">
                {AVATARES_PREDEFINIDOS.find(a => a.emoji === avatarSeleccionado)?.emoji || "😎"}
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full bg-zinc-800 flex items-center justify-center ring-4 ring-zinc-700 text-4xl text-zinc-600">
                ?
              </div>
            )}
          </div>

          {/* Tabs: Predefinido / Propio */}
          <div className="flex bg-zinc-800/50 rounded-xl p-1">
            <button
              onClick={() => {
                setAvatarTipo("predefinido");
                onUpdate({ avatar_tipo: "predefinido" });
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                avatarTipo === "predefinido"
                  ? "bg-zinc-700 shadow-sm text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              😊 Predefinido
            </button>
            <button
              onClick={() => {
                setAvatarTipo("propio");
                fileInputRef.current?.click();
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                avatarTipo === "propio"
                  ? "bg-zinc-700 shadow-sm text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              📷 Subir foto
            </button>
          </div>

          {/* Input file oculto */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleSubirImagen}
            className="hidden"
          />

          {/* Grid de avatares predefinidos */}
          {avatarTipo === "predefinido" && (
            <div className="grid grid-cols-8 gap-2">
              {AVATARES_PREDEFINIDOS.map((av) => (
                <button
                  key={av.id}
                  onClick={() => {
                    setAvatarSeleccionado(av.emoji);
                    onUpdate({ avatar_url: av.emoji, avatar_tipo: "predefinido" });
                  }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all duration-200 cursor-pointer ${
                    avatarSeleccionado === av.emoji
                      ? "bg-purple-600/30 ring-2 ring-purple-500 scale-110"
                      : "bg-zinc-800/50 hover:bg-zinc-700/50 hover:scale-105"
                  }`}
                  title={av.label}
                >
                  {av.emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* NOMBRE COMPLETO */}
        <div className="group rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6 space-y-4">
          <h3 className="text-sm font-bold text-zinc-300">Nombre completo</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">Nombre *</label>
              <input
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  onUpdate({ nombre: e.target.value });
                }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 placeholder-zinc-600"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">Apellido paterno *</label>
              <input
                type="text"
                placeholder="Apellido"
                value={apellidoPaterno}
                onChange={(e) => {
                  setApellidoPaterno(e.target.value);
                  onUpdate({ apellido_paterno: e.target.value });
                }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 placeholder-zinc-600"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">Apellido materno</label>
              <input
                type="text"
                placeholder="(opcional)"
                value={apellidoMaterno}
                onChange={(e) => {
                  setApellidoMaterno(e.target.value);
                  onUpdate({ apellido_materno: e.target.value });
                }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 placeholder-zinc-600"
              />
            </div>
          </div>
          {nombre && apellidoPaterno && (
            <p className="text-xs text-purple-400 text-center">
              Se mostrará como: <strong>{nombreCompleto}</strong>
            </p>
          )}
        </div>

        {/* GÉNERO Y SEXO */}
        <div className="group rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">Género *</label>
              <select
                value={genero}
                onChange={(e) => {
                  setGenero(e.target.value);
                  onUpdate({ genero: e.target.value });
                }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 appearance-none cursor-pointer"
              >
                <option value="" className="bg-zinc-900">Seleccionar...</option>
                {GENEROS.map((g) => (
                  <option key={g.value} value={g.value} className="bg-zinc-900">
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">
                Sexo biológico <span className="text-zinc-700">(opcional)</span>
              </label>
              <select
                value={sexoBiologico}
                onChange={(e) => {
                  setSexoBiologico(e.target.value);
                  onUpdate({ sexo_biologico: e.target.value });
                }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 appearance-none cursor-pointer"
              >
                <option value="" className="bg-zinc-900">Prefiero no decirlo</option>
                {SEXOS.map((s) => (
                  <option key={s.value} value={s.value} className="bg-zinc-900">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* FECHA DE NACIMIENTO */}
        <div className="group rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6 space-y-4">
          <h3 className="text-sm font-bold text-zinc-300">Fecha de nacimiento</h3>
          <input
            type="date"
            value={fechaNacimiento}
            onChange={(e) => {
              setFechaNacimiento(e.target.value);
              onUpdate({ fecha_nacimiento: e.target.value });
            }}
            max={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 focus:border-purple-500 rounded-xl text-sm outline-none transition-all text-zinc-200 [color-scheme:dark]"
          />
        </div>
      </div>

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
            onUpdate({
              nombre,
              apellido_paterno: apellidoPaterno,
              apellido_materno: apellidoMaterno,
              genero,
              sexo_biologico: sexoBiologico,
              fecha_nacimiento: fechaNacimiento,
            });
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

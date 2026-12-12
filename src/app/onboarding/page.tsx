"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Nav } from "@/components/nav";
import { usePyrion } from "@/lib/store";
import { GOALS, INDUSTRIES } from "@/lib/content";

const inputClass =
  "w-full rounded-xl border border-line bg-obsidian/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-muted/60 focus:border-ember/60";

const labelClass = "mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted";

export default function OnboardingPage() {
  const router = useRouter();
  const { saveProfile, state } = usePyrion();
  const [form, setForm] = useState({
    name: state.profile?.name ?? "",
    industry: state.profile?.industry ?? "",
    role: state.profile?.role ?? "",
    goal: state.profile?.goal ?? "",
  });
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.industry || !form.role.trim() || !form.goal) {
      setError("Completa los cuatro campos para continuar.");
      return;
    }
    setError(null);
    saveProfile({
      name: form.name.trim(),
      industry: form.industry,
      role: form.role.trim(),
      goal: form.goal,
    });
    router.push("/scan");
  }

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-ember">
          Paso 1 de 3
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">
          Tu perfil profesional
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Con esto personalizamos el diagnóstico, los ejemplos y las misiones.
          No pedimos correo ni contraseña.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className={labelClass}>
              Nombre
            </label>
            <input
              id="name"
              className={inputClass}
              value={form.name}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, name: event.target.value }))
              }
              placeholder="Cómo te llamas"
              autoComplete="name"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="industry" className={labelClass}>
                Industria
              </label>
              <select
                id="industry"
                className={inputClass}
                value={form.industry}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    industry: event.target.value,
                  }))
                }
              >
                <option value="">Selecciona una opción</option>
                {INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="role" className={labelClass}>
                Rol
              </label>
              <input
                id="role"
                className={inputClass}
                value={form.role}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    role: event.target.value,
                  }))
                }
                placeholder="Ej. Coordinador de marketing"
              />
            </div>
          </div>

          <div>
            <label htmlFor="goal" className={labelClass}>
              ¿Qué quieres lograr con IA?
            </label>
            <select
              id="goal"
              className={inputClass}
              value={form.goal}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, goal: event.target.value }))
              }
            >
              <option value="">Selecciona una opción</option>
              {GOALS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="text-sm text-ember">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-ember px-6 py-3 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.01]"
          >
            Continuar al diagnóstico
          </button>
        </form>
      </main>
    </>
  );
}

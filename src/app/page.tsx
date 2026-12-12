import Link from "next/link";
import { Logo } from "@/components/logo";
import { Nav } from "@/components/nav";

const STEPS = [
  {
    number: "01",
    title: "Diagnóstico",
    body: "Diez preguntas sobre tu trabajo real. Obtienes un nivel de madurez del 1 al 7 y un mapa de fortalezas y brechas.",
  },
  {
    number: "02",
    title: "Ruta y cartas",
    body: "Recibes un mazo inicial de competencias y una ruta ordenada por lo que tu industria necesita primero.",
  },
  {
    number: "03",
    title: "Evidencia",
    body: "Resuelves una misión de tu trabajo, la evalúas con una rúbrica explícita y tu criatura evoluciona.",
  },
];

const LEVELS = [
  "Curioso",
  "Explorador",
  "Usuario",
  "Practicante",
  "Integrador",
  "Implementador",
  "Estratega",
];

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <section className="grid-backdrop border-b border-line">
          <div className="mx-auto w-full max-w-6xl px-5 py-24">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-ember">
                <Logo size={14} />
                AI Skill Evolution
              </span>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl">
                Enciende tu potencial.
                <br />
                <span className="bg-gradient-to-r from-ember via-arcane to-plasma bg-clip-text text-transparent">
                  Evoluciona con IA.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Los profesionales no necesitan más cursos de inteligencia
                artificial. Necesitan saber qué aprender, cómo aplicarlo en su
                trabajo y si de verdad están mejorando.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/onboarding"
                  className="rounded-xl bg-ember px-6 py-3 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
                >
                  Comenzar diagnóstico
                </Link>
                <Link
                  href="/scan"
                  className="rounded-xl border border-line px-6 py-3 text-sm font-medium text-muted transition-colors hover:text-white"
                >
                  Ver el diagnóstico
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-20">
          <h2 className="font-display text-2xl font-semibold text-white">
            Un ciclo, no una biblioteca de videos
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-ember">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-surface/30">
          <div className="mx-auto w-full max-w-6xl px-5 py-16">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
              Siete niveles de madurez
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {LEVELS.map((name, index) => (
                <div
                  key={name}
                  className="rounded-xl border border-line bg-obsidian/60 p-3"
                >
                  <span className="font-display text-xl font-semibold text-ember">
                    {index + 1}
                  </span>
                  <p className="mt-1 text-xs text-muted">{name}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">
              El nivel se asigna con una rúbrica reproducible a partir de tus
              respuestas. La experiencia acumulada no cambia tu nivel: el
              dominio se demuestra con evidencia.
            </p>
          </div>
        </section>

        <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-10 text-xs text-muted">
          <span>KRATOS · AI Lab School Challenge</span>
          <span>PYRION es una marca de trabajo. Identidad e ilustraciones originales.</span>
        </footer>
      </main>
    </>
  );
}

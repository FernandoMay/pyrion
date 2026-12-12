# PYRION — AI Skill Evolution

Demo para el **AI Lab School Challenge**. Equipo **KRATOS**.

PYRION diagnostica la madurez en IA de un profesional (niveles 1–7), le entrega
una ruta personalizada y evalúa misiones reales con una rúbrica explícita. Las
cartas y la criatura son la capa de motivación; el avance profesional se
demuestra con evidencia, no con puntos.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 (tokens en `src/app/globals.css`, sin `tailwind.config`)
- `motion` para animaciones de revelado y tarjetas
- Vitest para el motor determinista
- Persistencia: `localStorage` detrás de una interfaz de repositorio

## Correr

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:3000`.

## Verificar

```bash
pnpm test        # motor de diagnóstico, rúbrica y XP
pnpm typecheck
pnpm lint
pnpm build
```

## Caso de evaluación de ejemplo

```bash
pnpm demo   # perfil → SkillScan → diagnóstico → misión → rúbrica, sin UI
```

Corre los motores reales sobre un caso concreto y determinista: las mismas respuestas siempre producen el mismo nivel y el mismo score.

## Variables de entorno

`OPENAI_API_KEY` es **opcional**. Sin clave, el mentor responde en modo local
determinista y la rúbrica sigue evaluando normalmente: la demo nunca depende
del proveedor.

Copia `.env.example` a `.env.local` si quieres conectar el modelo.

## Decisiones de arquitectura

- **El diagnóstico es determinista y puro.** `src/lib/scan.ts` calcula el nivel
  como la media redondeada de las señales de cada respuesta. Las mismas
  respuestas producen siempre el mismo nivel. El modelo no asigna niveles.
- **La rúbrica decide, el modelo aconseja.** `src/lib/rubric.ts` evalúa con
  reglas explicables sobre el texto. El mentor ayuda a estructurar la entrega,
  no a calificarla.
- **XP idempotente.** Cada evento tiene identidad `profile:type:ref`, así que
  recargar o reenviar nunca duplica recompensas (`src/lib/xp.ts`).
- **XP no cambia el nivel.** El nivel sale solo del diagnóstico.
- **Sin Supabase en la v1.** La persistencia está detrás de `PyrionRepository`;
  agregar un adaptador remoto no toca la UI.

## Alcance de la demo

Implementado (P0):

- Onboarding de perfil profesional
- SkillScan de 10 preguntas con nivel 1–7, fortalezas y brechas
- Sobre inicial con revelado animado de 3 cartas deterministas
- Panel con nivel, XP, criatura y siguiente misión
- Colección de 12 cartas con estados y detalle
- Mission Arena con 3 misiones, mentor y evaluación por rúbrica
- Persistencia local y reinicio de demo

Fuera de alcance (explícito): autenticación, multiusuario, ranking social,
rachas, tokens transferibles y blockchain.

## Guion de demo (2:30)

1. `0:00` El problema: saber que hay que adoptar IA, sin saber por dónde.
2. `0:25` Onboarding + diagnóstico → nivel y brechas.
3. `0:50` Apertura del sobre y lectura de una carta.
4. `1:15` Misión: usar el mentor y entregar.
5. `1:55` Rúbrica, XP y evolución de la criatura.
6. `2:20` Visión: PYRION · KRATOS.

## Nota legal

PYRION es un nombre de trabajo; su disponibilidad no está verificada. Las
ilustraciones, la criatura, los nombres de cartas y el logotipo son originales:
no se reutiliza propiedad intelectual de ninguna franquicia de cartas.

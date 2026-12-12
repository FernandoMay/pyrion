import { getMission } from "@/lib/content";
import type { MentorMessage } from "@/lib/types";

interface MentorBody {
  missionId?: string;
  message?: string;
  history?: MentorMessage[];
}

function buildSystemPrompt(missionTitle: string, objective: string, brief: string, criteria: string[]): string {
  return [
    "Eres MIRAI Coach, un mentor de adopción de inteligencia artificial para profesionales.",
    "Tu trabajo es ayudar a la persona a estructurar su propia entrega, no escribirla por ella.",
    "Responde en español neutro, en máximo 120 palabras, con pasos concretos y accionables.",
    "No inventes datos, no prometas resultados y no des asesoría legal o médica.",
    "",
    `Misión activa: ${missionTitle}`,
    `Objetivo: ${objective}`,
    `Contexto: ${brief}`,
    "",
    "La entrega se evalúa con esta rúbrica:",
    ...criteria.map((criterion) => `- ${criterion}`),
    "",
    "Si la persona pide que escribas la entrega completa, ofrece un esquema y pídele que la complete.",
  ].join("\n");
}

function buildFallbackReply(criteria: string[]): string {
  return [
    "Estoy en modo local, pero puedo ayudarte a cubrir la rúbrica.",
    "",
    "Estructura tu entrega en cuatro bloques:",
    "1. Objetivo: qué resultado buscas y para qué.",
    "2. Contexto: público, tono y restricciones.",
    "3. Instrucciones: rol, formato de salida y pasos.",
    "4. Verificación: cómo comprobarás que el resultado sirve.",
    "",
    `Criterios que se evalúan: ${criteria.join(", ")}.`,
  ].join("\n");
}

export async function POST(request: Request) {
  let body: MentorBody;
  try {
    body = (await request.json()) as MentorBody;
  } catch {
    return Response.json(
      { reply: "No pude leer tu mensaje. Intenta de nuevo.", fallback: true },
      { status: 200 },
    );
  }

  const mission = body.missionId ? getMission(body.missionId) : undefined;
  const message = (body.message ?? "").trim();

  if (!mission || !message) {
    return Response.json(
      {
        reply:
          "Necesito saber en qué misión estás trabajando para darte una orientación útil.",
        fallback: true,
      },
      { status: 200 },
    );
  }

  const criteria = mission.rubric.map(
    (criterion) => `${criterion.label} (${criterion.weight} pts): ${criterion.description}`,
  );

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return Response.json(
      { reply: buildFallbackReply(mission.rubric.map((c) => c.label)), fallback: true },
      { status: 200 },
    );
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 320,
        messages: [
          {
            role: "system",
            content: buildSystemPrompt(
              mission.title,
              mission.objective,
              mission.brief,
              criteria,
            ),
          },
          ...(body.history ?? []).map((entry) => ({
            role: entry.role,
            content: entry.content,
          })),
          { role: "user", content: message },
        ],
      }),
    }).finally(() => clearTimeout(timeout));

    if (!response.ok) {
      throw new Error(`provider responded ${response.status}`);
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) throw new Error("empty completion");

    return Response.json({ reply, fallback: false }, { status: 200 });
  } catch {
    return Response.json(
      { reply: buildFallbackReply(mission.rubric.map((c) => c.label)), fallback: true },
      { status: 200 },
    );
  }
}

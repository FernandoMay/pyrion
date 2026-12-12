import type { Level, Mission, RubricCriterion, Skill } from "./types";

export const INDUSTRIES = [
  "Marketing",
  "Finanzas",
  "Educación",
  "Operaciones",
  "Tecnología",
  "Salud",
  "Legal",
  "Otra",
] as const;

export const GOALS = [
  "Ahorrar tiempo en tareas repetitivas",
  "Mejorar la calidad de mis entregables",
  "Decidir con datos",
  "Automatizar procesos de mi equipo",
  "Diseñar la estrategia de IA del área",
] as const;

export const INDUSTRY_EXAMPLE_KEYS = [
  "marketing",
  "finanzas",
  "educacion",
  "operaciones",
  "tecnologia",
  "salud",
  "legal",
  "otra",
] as const;

export function industryKey(industry: string): string {
  const normalized = industry
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (normalized.startsWith("marketing")) return "marketing";
  if (normalized.startsWith("finanza")) return "finanzas";
  if (normalized.startsWith("educacion")) return "educacion";
  if (normalized.startsWith("operacion")) return "operaciones";
  if (normalized.startsWith("tecnolog")) return "tecnologia";
  if (normalized.startsWith("salud")) return "salud";
  if (normalized.startsWith("legal")) return "legal";
  return "otra";
}

export const SKILLS: Skill[] = [
  {
    id: "skill-prompting-01",
    name: "Fundamentos de Prompting",
    category: "prompting",
    rarity: "common",
    levelRequired: 1,
    description:
      "Escribir instrucciones claras con objetivo, contexto y formato esperado.",
    evidenceHint: "Un prompt que puedas reutilizar en una tarea real.",
  },
  {
    id: "skill-prompting-02",
    name: "Prompt con Rol y Formato",
    category: "prompting",
    rarity: "special",
    levelRequired: 3,
    description:
      "Asignar un rol al modelo y definir estructura de salida verificable.",
    evidenceHint: "Un prompt con rol, formato y criterios de aceptación.",
    missionId: "mission-prompt-campaign",
  },
  {
    id: "skill-prompting-03",
    name: "Evaluación de Prompts",
    category: "prompting",
    rarity: "epic",
    levelRequired: 5,
    description:
      "Comparar variantes de un prompt y elegir con criterios explícitos.",
    evidenceHint: "Dos variantes comparadas con el mismo caso de prueba.",
  },
  {
    id: "skill-research-01",
    name: "Búsqueda Asistida",
    category: "research",
    rarity: "common",
    levelRequired: 2,
    description: "Localizar información relevante sin perder la fuente original.",
    evidenceHint: "Una lista de hallazgos con su fuente citada.",
  },
  {
    id: "skill-research-02",
    name: "Síntesis de Fuentes",
    category: "research",
    rarity: "special",
    levelRequired: 4,
    description: "Contrastar varias fuentes y detectar contradicciones.",
    evidenceHint: "Una síntesis donde marques acuerdos y desacuerdos.",
  },
  {
    id: "skill-data-01",
    name: "Análisis Exploratorio con IA",
    category: "data",
    rarity: "common",
    levelRequired: 3,
    description: "Convertir un conjunto de datos en preguntas y hallazgos útiles.",
    evidenceHint: "Tres hallazgos con evidencia numérica.",
  },
  {
    id: "skill-data-02",
    name: "Métricas y Evidencia",
    category: "data",
    rarity: "special",
    levelRequired: 5,
    description: "Definir métricas que demuestren impacto y no solo actividad.",
    evidenceHint: "Una métrica con línea base y meta.",
  },
  {
    id: "skill-automation-01",
    name: "Automatización de Reportes",
    category: "automation",
    rarity: "special",
    levelRequired: 4,
    description: "Transformar un reporte manual en un flujo repetible.",
    evidenceHint: "El flujo descrito paso a paso y su punto de control.",
    missionId: "mission-automate-report",
  },
  {
    id: "skill-automation-02",
    name: "Flujos Conectados",
    category: "automation",
    rarity: "epic",
    levelRequired: 6,
    description: "Conectar herramientas con manejo de errores y reintentos.",
    evidenceHint: "Un diagrama de flujo con rutas de fallo.",
  },
  {
    id: "skill-development-01",
    name: "Código Asistido",
    category: "development",
    rarity: "common",
    levelRequired: 3,
    description: "Usar IA para escribir, explicar y revisar código propio.",
    evidenceHint: "Un fragmento de código con su explicación.",
  },
  {
    id: "skill-agents-01",
    name: "Diseño de Agentes",
    category: "agents",
    rarity: "epic",
    levelRequired: 6,
    description: "Definir tareas, herramientas y límites de un agente.",
    evidenceHint: "El alcance del agente y sus criterios de parada.",
    missionId: "mission-agent-design",
  },
  {
    id: "skill-strategy-01",
    name: "Estrategia de IA",
    category: "strategy",
    rarity: "epic",
    levelRequired: 7,
    description: "Alinear inversión en IA con objetivos organizacionales medibles.",
    evidenceHint: "Un caso de negocio con riesgos y métricas.",
  },
];

const STANDARD_RUBRIC: RubricCriterion[] = [
  {
    id: "objective",
    label: "Claridad del objetivo",
    weight: 25,
    description: "Se entiende qué resultado se busca y para qué.",
  },
  {
    id: "context",
    label: "Contexto suficiente",
    weight: 25,
    description: "Incluye audiencia, situación o restricciones relevantes.",
  },
  {
    id: "instructions",
    label: "Calidad de las instrucciones",
    weight: 30,
    description: "La instrucción es estructurada y delimita formato y tono.",
  },
  {
    id: "verification",
    label: "Verificación",
    weight: 20,
    description: "Explica cómo comprobaría que el resultado sirve.",
  },
];

export const MISSIONS: Mission[] = [
  {
    id: "mission-prompt-campaign",
    title: "Diseña un prompt de campaña",
    category: "prompting",
    level: 2,
    objective:
      "Construir un prompt reutilizable que genere una propuesta de campaña alineada a un público concreto.",
    brief:
      "Elige una campaña real de tu trabajo. Escribe el prompt que le darías a un asistente de IA para obtener una primera propuesta que puedas presentar a tu equipo.",
    steps: [
      "Define el objetivo de la campaña en una frase.",
      "Describe el público y el tono de comunicación.",
      "Escribe el prompt incluyendo rol, formato de salida y criterios de calidad.",
      "Explica cómo verificarías que la propuesta sirve antes de presentarla.",
    ],
    exampleByIndustry: {
      marketing:
        "Lanza un producto de suscripción a un público de 25 a 40 años que ya conoce la marca. Tono cercano, sin promesas exageradas.",
      finanzas:
        "Explica un nuevo producto de inversión a clientes conservadores. Tono claro, sin tecnicismos y con advertencia de riesgo.",
      educacion:
        "Invita a docentes a un taller de evaluación con IA. Tono motivador y con instrucciones concretas de inscripción.",
      operaciones:
        "Comunica un cambio de proveedor a los equipos de planta. Tono directo y con fechas y responsables.",
      tecnologia:
        "Anuncia una nueva API interna a equipos producto. Tono técnico, con ejemplo de uso y límites del servicio.",
      salud:
        "Informa a pacientes sobre un nuevo canal de seguimiento. Tono empático, sin diagnosticar ni prometer resultados.",
      legal:
        "Comunica una actualización de política interna. Tono preciso, con alcance y fecha de entrada en vigor.",
      otra:
        "Describe una campaña de comunicación interna para tu área, con objetivo, público y tono.",
    },
    rubric: STANDARD_RUBRIC,
    xp: 100,
    rewardSkillId: "skill-prompting-02",
    available: true,
  },
  {
    id: "mission-automate-report",
    title: "Automatiza un reporte recurrente",
    category: "automation",
    level: 4,
    objective:
      "Diseñar un flujo que produzca un reporte periódico con menos trabajo manual y un punto de control claro.",
    brief:
      "Toma un reporte que hoy armas a mano cada semana o cada mes. Describe el flujo automatizado y dónde revisarías el resultado antes de enviarlo.",
    steps: [
      "Identifica la fuente de datos y la frecuencia del reporte.",
      "Describe el flujo paso a paso, con la herramienta de cada paso.",
      "Define qué revisarías manualmente y por qué.",
      "Explica qué harías si un paso falla.",
    ],
    exampleByIndustry: {
      marketing:
        "Reporte semanal de desempeño de campañas desde la plataforma de anuncios hacia una hoja de cálculo y un resumen ejecutivo.",
      finanzas:
        "Cierre mensual de gastos: consolidación de extractos, validación de anomalías y resumen para dirección.",
      educacion:
        "Reporte de avance de alumnos por curso, con alertas de quienes no han entregado.",
      operaciones:
        "Reporte diario de incidencias de planta, con clasificación automática y escalamiento.",
      tecnologia:
        "Resumen semanal de errores en producción a partir de los logs, agrupado por servicio.",
      salud:
        "Reporte de ocupación y tiempos de espera, sin datos identificables de pacientes.",
      legal:
        "Seguimiento de vencimientos de contratos con alertas previas.",
      otra:
        "Describe un reporte periódico de tu área y cómo lo automatizarías.",
    },
    rubric: STANDARD_RUBRIC,
    xp: 100,
    rewardSkillId: "skill-automation-01",
    available: true,
  },
  {
    id: "mission-agent-design",
    title: "Diseña un agente para tu equipo",
    category: "agents",
    level: 6,
    objective:
      "Definir el alcance, las herramientas y los límites de un agente que resuelva una tarea acotada.",
    brief:
      "Elige una tarea repetitiva de tu equipo que podría delegarse a un agente. Define qué hace, con qué herramientas y cuándo debe detenerse.",
    steps: [
      "Define la tarea y el resultado esperado.",
      "Enumera las herramientas o fuentes que el agente puede usar.",
      "Establece límites: qué no puede hacer y cuándo pide intervención humana.",
      "Define cómo medirías si el agente funciona.",
    ],
    exampleByIndustry: {
      marketing:
        "Agente que revisa borradores de contenido y señala faltas de tono antes de publicar.",
      finanzas:
        "Agente que clasifica facturas y escala las que no coinciden con la orden de compra.",
      educacion:
        "Agente que responde dudas frecuentes de alumnos citando el reglamento del curso.",
      operaciones:
        "Agente que prioriza tickets de mantenimiento según criticidad y disponibilidad.",
      tecnologia:
        "Agente que resume incidencias y propone un primer diagnóstico sin aplicar cambios.",
      salud:
        "Agente que organiza solicitudes administrativas, sin interpretar información clínica.",
      legal:
        "Agente que compara contratos contra una plantilla y marca cláusulas atípicas.",
      otra:
        "Describe una tarea repetitiva de tu equipo y el agente que la resolvería.",
    },
    rubric: STANDARD_RUBRIC,
    xp: 100,
    rewardSkillId: "skill-agents-01",
    available: true,
  },
];

export function getMission(id: string): Mission | undefined {
  return MISSIONS.find((mission) => mission.id === id);
}

export function getSkill(id: string): Skill | undefined {
  return SKILLS.find((skill) => skill.id === id);
}

export function getSkillByCategory(category: string): Skill[] {
  return SKILLS.filter((skill) => skill.category === category);
}

/**
 * Deterministic starter pack: the same level always yields the same three
 * cards. No randomness, so the demo is reproducible.
 */
export function starterPackForLevel(level: Level): string[] {
  const pools: Record<Level, string[]> = {
    1: ["skill-prompting-01", "skill-research-01", "skill-development-01"],
    2: ["skill-prompting-01", "skill-research-01", "skill-data-01"],
    3: ["skill-prompting-02", "skill-data-01", "skill-research-01"],
    4: ["skill-prompting-02", "skill-automation-01", "skill-research-02"],
    5: ["skill-prompting-02", "skill-automation-01", "skill-data-02"],
    6: ["skill-automation-02", "skill-agents-01", "skill-prompting-03"],
    7: ["skill-agents-01", "skill-strategy-01", "skill-automation-02"],
  };
  return pools[level];
}

export const CATEGORY_LABELS: Record<string, string> = {
  prompting: "Prompting",
  research: "Research",
  data: "Data",
  automation: "Automation",
  development: "Development",
  agents: "Agents",
  strategy: "Strategy",
};

export const RARITY_LABELS: Record<string, string> = {
  common: "Común",
  special: "Especial",
  epic: "Épica",
};

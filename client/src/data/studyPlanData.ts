export interface Subject {
  id: string;
  name: string;
  nameShort: string;
  difficulty: "hard-quantitative" | "medium-theory" | "light-elective";
  hoursPerWeek: number;
  examDate: string | null; // ISO date string
  studyMethod: StudyMethod;
  resources: string[];
  evaluation: EvaluationInfo;
  attendanceRequired: boolean;
  notes: string;
  color: string;
  notionKeywords?: string[];
}

export interface StudyMethod {
  type: "quantitative" | "theory" | "elective";
  steps: string[];
  antiDistraction: string;
}

export interface EvaluationInfo {
  continuous: number;
  finalExam: number;
  notes: string;
}

export interface WeeklyBlock {
  time: string;
  type: "study" | "class" | "prayer" | "sport" | "rest" | "meal";
  label: string;
  subjectId?: string;
  blockType?: "deep-work" | "practice" | "review" | "light";
}

export interface DaySchedule {
  day: string;
  dayShort: string;
  blocks: WeeklyBlock[];
}

export interface SubjectRotation {
  day: string;
  blockA: string; // AM deep work
  blockB: string; // PM session
  blockC: string; // Evening session
  blockD: string; // Night review
}

// ─── SUBJECTS ────────────────────────────────────────────────────────────────

export const SUBJECTS: Subject[] = [
  {
    id: "econometria",
    name: "Econometría",
    nameShort: "Econom.",
    difficulty: "hard-quantitative",
    hoursPerWeek: 5,
    examDate: "2026-06-18",
    color: "#E76F51",
    studyMethod: {
      type: "quantitative",
      steps: [
        "1. Revisar concepto del tema (30 min) con apuntes de academia",
        "2. Resolver ejemplos guiados del libro (30 min)",
        "3. Hacer 2–3 problemas de exámenes anteriores (45 min)",
        "4. Anotar errores en cuaderno de errores (15 min)",
        "5. Semana previa al examen: solo exámenes anteriores, sin teoría",
      ],
      antiDistraction:
        "Solo buscar vídeos si son específicamente del ejercicio del aula — máx. 10 min",
    },
    resources: [
      "Apuntes de academia de Econometría",
      "Stock & Watson — Introducción a la Econometría",
      "OCW UPV/EHU: Análisis de Regresión con Gretl",
      "Exámenes anteriores (múltiples)",
      "Software Gretl para prácticas",
    ],
    evaluation: {
      continuous: 30,
      finalExam: 70,
      notes: "Mínimo 4/10 en el examen final para hacer media. Calculadora permitida.",
    },
    attendanceRequired: true,
    notes: "Temas clave: MCO, inferencia, especificación. Usar Gretl en prácticas.",
    notionKeywords: ["econometría", "econometria", "gretl", "mco"],
  },
  {
    id: "estadistica",
    name: "Estadística Aplicada",
    nameShort: "Estadís.",
    difficulty: "hard-quantitative",
    hoursPerWeek: 5,
    examDate: "2026-05-19",
    color: "#E63946",
    studyMethod: {
      type: "quantitative",
      steps: [
        "1. Revisar distribución o concepto del tema (20 min)",
        "2. Tablas de distribuciones: practicar cálculos a mano (30 min)",
        "3. Resolver ejercicios de aula (30 min)",
        "4. Hacer al menos 1 examen anterior completo por semana (60 min)",
        "5. Corregir y anotar errores — repetir los fallados",
      ],
      antiDistraction:
        "Examen más próximo — prioridad máxima. Si algo no se entiende, buscar en OCW UPV/EHU, no en YouTube genérico",
    },
    resources: [
      "Martín-Pliego y Ruíz-Maya (libro referencia)",
      "Exámenes anteriores (abundantes)",
      "Tablas estadísticas impresas",
      "Prácticas de aula UPV/EHU",
    ],
    evaluation: {
      continuous: 30,
      finalExam: 70,
      notes: "Seminarios y prácticas contribuyen a nota continua. Examen más temprano: 19 mayo.",
    },
    attendanceRequired: false,
    notes: "Ya vista superficialmente el año pasado. Enfocarse en contrastes de hipótesis y muestreo.",
    notionKeywords: ["estadística", "estadistica", "distribución", "contraste", "muestreo"],
  },
  {
    id: "consolidacion",
    name: "Consolidación de Estados Contables",
    nameShort: "Consol.",
    difficulty: "hard-quantitative",
    hoursPerWeek: 5,
    examDate: "2026-05-29",
    color: "#F4A261",
    studyMethod: {
      type: "quantitative",
      steps: [
        "1. Estudiar el método de consolidación del tema (30 min)",
        "2. Resolver caso práctico del manual paso a paso (45 min)",
        "3. Repetir caso sin mirar solución (30 min)",
        "4. Hacer un ejercicio de examen anterior (45 min)",
        "5. Cuaderno de errores: anotar ajustes y eliminaciones que fallan",
      ],
      antiDistraction:
        "Asignatura compleja. Ir a clase es clave para las prácticas evaluables (20% nota). Sin YouTube — usar manual CISS y Pirámide.",
    },
    resources: [
      "Martín Rodríguez & Aguilera — Manual de Consolidación Contable",
      "Álvarez Melcón & Corona — Cuentas Anuales Consolidadas",
      "Prácticas de ordenador (evaluables 20%)",
      "Exámenes anteriores",
    ],
    evaluation: {
      continuous: 30,
      finalExam: 70,
      notes: "10% presentación + 20% problemas evaluables + 70% examen. Necesario superar examen para hacer media.",
    },
    attendanceRequired: true,
    notes: "Ir a las prácticas de ordenador es obligatorio para el 20% de nota.",
    notionKeywords: ["consolidación", "consolidacion", "estados contables", "grupos"],
  },
  {
    id: "macro",
    name: "Macroeconomía",
    nameShort: "Macro",
    difficulty: "hard-quantitative",
    hoursPerWeek: 4,
    examDate: "2026-06-24",
    color: "#2A9D8F",
    studyMethod: {
      type: "quantitative",
      steps: [
        "1. Leer capítulo del Blanchard con comprensión activa (45 min)",
        "2. Identificar el modelo/ecuación central del tema — dibujar el gráfico",
        "3. Resolver ejercicios numéricos de seminario (30 min)",
        "4. Hacer preguntas tipo test de exámenes anteriores (20 min)",
        "5. Exámenes completos en las últimas 3 semanas antes del 24 junio",
      ],
      antiDistraction:
        "Blanchard es la referencia. Para los gráficos IS-LM-PC no hay atajo — hacerlos a mano hasta automatizarlos.",
    },
    resources: [
      "Blanchard — Macroeconomía 7ª edición (Pearson)",
      "Exámenes anteriores corregidos (muchos disponibles)",
      "Seminarios de clase (resolver en grupos)",
    ],
    evaluation: {
      continuous: 30,
      finalExam: 70,
      notes: "30% prueba continua + 70% examen final. Opción de ir solo al final (100%).",
    },
    attendanceRequired: true,
    notes: "Temas: IS-LM, Phillips, IS-LM-PC, crecimiento, economía abierta. Último examen pero difícil.",
    notionKeywords: ["macroeconomía", "macroeconomia", "macro", "blanchard", "is-lm"],
  },
  {
    id: "analisis",
    name: "Análisis Contable",
    nameShort: "Análisis",
    difficulty: "hard-quantitative",
    hoursPerWeek: 3,
    examDate: "2026-06-17",
    color: "#457B9D",
    studyMethod: {
      type: "quantitative",
      steps: [
        "1. Revisar los ratios del tema — entender qué miden (20 min)",
        "2. Hacer un caso práctico del OCW UPV/EHU (40 min)",
        "3. Aplicar ratios a estados financieros reales del Registro Mercantil",
        "4. Exámenes anteriores — especialmente análisis de liquidez y rentabilidad",
        "5. Los 18h de prácticas de ordenador son 50% de la nota — no faltar",
      ],
      antiDistraction:
        "50% nota son prácticas — la asistencia a prácticas de ordenador es imprescindible.",
    },
    resources: [
      "Muñoz Merchante — Análisis de Estados Financieros + Ejercicios",
      "OCW UPV/EHU (openCourseWare) — casos prácticos abiertos",
      "CNMV y Registro Mercantil (cuentas anuales reales)",
      "Exámenes anteriores disponibles",
    ],
    evaluation: {
      continuous: 50,
      finalExam: 50,
      notes: "50% prácticas (ordenador) + 50% prueba escrita. Vista superficialmente el año pasado.",
    },
    attendanceRequired: true,
    notes: "Ir a todas las prácticas de ordenador — valen el 50% de la nota.",
    notionKeywords: ["análisis contable", "analisis contable", "ratios", "rentabilidad", "liquidez"],
  },
  {
    id: "estrategica",
    name: "Dirección Estratégica: Crecimiento y Desarrollo",
    nameShort: "Dir. Estrat.",
    difficulty: "medium-theory",
    hoursPerWeek: 3,
    examDate: null,
    color: "#6A4C93",
    studyMethod: {
      type: "theory",
      steps: [
        "1. Leer unidad didáctica con lectura activa (40 min)",
        "2. Hacer mapa conceptual de los conceptos clave (20 min)",
        "3. Active recall: cerrar apuntes y explicar el tema en voz alta (15 min)",
        "4. Relacionar con casos empresariales reales del temario",
      ],
      antiDistraction:
        "Tu punto fuerte (textos). No sobreestudiar — 3h/semana son suficientes.",
    },
    resources: [
      "Grant — Dirección Estratégica: Conceptos, Técnicas y Aplicaciones",
      "Guerras y Navas — La Dirección Estratégica de la Empresa",
      "Casos de empresa del temario",
    ],
    evaluation: {
      continuous: 30,
      finalExam: 70,
      notes: "Evaluación continua + examen final. Sin examen final = No presentado.",
    },
    attendanceRequired: true,
    notes: "4 UDs: Crecimiento, Modalidades, Internacionalización, Innovación Estratégica.",
    notionKeywords: ["dirección estratégica", "estrategica", "crecimiento", "internacionalización"],
  },
  {
    id: "innovacion",
    name: "Gestión de la Innovación",
    nameShort: "Innovac.",
    difficulty: "light-elective",
    hoursPerWeek: 2,
    examDate: "2026-06-04",
    color: "#80B918",
    studyMethod: {
      type: "elective",
      steps: [
        "1. Asistir a clase y tomar notas (prioritario)",
        "2. Completar tareas asignadas a tiempo",
        "3. Repasar notas de clase la misma semana (20 min)",
        "4. Preparar examen final en las 2 semanas previas al 4 junio",
      ],
      antiDistraction:
        "Examen el 4 de junio — no descuidar. Aunque faltar a veces sea permitido, asistir regularmente.",
    },
    resources: ["Apuntes de clase", "Tareas y búsquedas realizadas en clase"],
    evaluation: {
      continuous: 60,
      finalExam: 40,
      notes: "Tareas + examen final. Las tareas son gran parte de la nota.",
    },
    attendanceRequired: false,
    notes: "Ir a clase cuando sea posible. El profesor valora la asistencia.",
    notionKeywords: ["innovación", "innovacion", "gestión innovación"],
  },
  {
    id: "emprendizaje",
    name: "Emprendizaje y Creación de Empresas",
    nameShort: "Emprend.",
    difficulty: "light-elective",
    hoursPerWeek: 1.5,
    examDate: null,
    color: "#52B788",
    studyMethod: {
      type: "elective",
      steps: [
        "1. NO FALTAR A CLASE — el examen es sobre temas 4 y 5 dados en clase",
        "2. Aprender la normativa de constitución de empresas (tema 4)",
        "3. Completar las tareas asignadas (evaluación continua)",
        "4. En las 2 semanas previas: repasar apuntes temas 4 y 5",
      ],
      antiDistraction:
        "La profesora ya indicó el tema del examen — no hay excusa para no prepararlo bien.",
    },
    resources: [
      "Apuntes de clase (temas 4 y 5 — obligatorios)",
      "Normativa de constitución de empresas en España",
    ],
    evaluation: {
      continuous: 50,
      finalExam: 50,
      notes: "Evaluación continua + examen final temas 4–5. Asistencia imprescindible.",
    },
    attendanceRequired: true,
    notes: "No faltar. Examen sobre constitución de empresas (tema 4 confirmado por profesora).",
    notionKeywords: ["emprendizaje", "emprendimiento", "creación empresas", "constitución"],
  },
  {
    id: "familiar",
    name: "Gestión de la Empresa Familiar",
    nameShort: "E. Familiar",
    difficulty: "light-elective",
    hoursPerWeek: 0.5,
    examDate: null,
    color: "#A8DADC",
    studyMethod: {
      type: "elective",
      steps: [
        "1. Asistir a todas las clases — es la evaluación principal",
        "2. Completar las tareas en 30 min/semana como máximo",
        "3. No invertir tiempo de estudio adicional",
      ],
      antiDistraction: "No sobreestudiar. La clave es la asistencia y las tareas.",
    },
    resources: ["Apuntes de clase", "Tareas semanales"],
    evaluation: {
      continuous: 100,
      finalExam: 0,
      notes: "Sin examen final. Solo evaluación continua — asistencia y tareas.",
    },
    attendanceRequired: true,
    notes: "Gestionable solo con asistencia. Máx. 30 min/semana fuera de clase.",
    notionKeywords: ["empresa familiar", "nauterra", "familiar"],
  },
];

// ─── EXAM DATES SORTED ───────────────────────────────────────────────────────

export const EXAM_TIMELINE = SUBJECTS.filter((s) => s.examDate !== null).sort(
  (a, b) => new Date(a.examDate!).getTime() - new Date(b.examDate!).getTime()
);

export function getDaysUntilExam(examDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exam = new Date(examDate);
  exam.setHours(0, 0, 0, 0);
  return Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

// ─── WEEKLY SCHEDULE ─────────────────────────────────────────────────────────

export const WEEKLY_ROTATION: SubjectRotation[] = [
  {
    day: "Lunes",
    blockA: "Econometría (ejercicios)",
    blockB: "Estadística Aplicada (exámenes anteriores)",
    blockC: "Consolidación (casos prácticos)",
    blockD: "Repaso Macro (notas)",
  },
  {
    day: "Martes",
    blockA: "Macroeconomía (Blanchard + problemas)",
    blockB: "Consolidación (ejercicios clase)",
    blockC: "Econometría (problemas avanzados)",
    blockD: "Repaso Estadística",
  },
  {
    day: "Miércoles",
    blockA: "Estadística Aplicada (examen completo)",
    blockB: "Análisis Contable (ratios + casos)",
    blockC: "Dir. Estratégica (lectura activa)",
    blockD: "Repaso Consolidación",
  },
  {
    day: "Jueves",
    blockA: "Econometría (exámenes anteriores)",
    blockB: "Macroeconomía (gráficos IS-LM)",
    blockC: "Análisis Contable (prácticas OCW)",
    blockD: "Repaso Econometría",
  },
  {
    day: "Viernes",
    blockA: "Estadística Aplicada (temas débiles)",
    blockB: "Dir. Estratégica (mapas conceptuales)",
    blockC: "Consolidación (repaso errores)",
    blockD: "Repaso ligero (cualquier asignatura)",
  },
  {
    day: "Sábado",
    blockA: "Macro (sesión larga — 2h)",
    blockB: "Econometría (simulacro examen)",
    blockC: "Análisis Contable (casos completos)",
    blockD: "Libre",
  },
  {
    day: "Domingo",
    blockA: "Repaso ligero (máx. 2h) — elegir 1 asignatura",
    blockB: "Descanso",
    blockC: "Descanso",
    blockD: "Descanso",
  },
];

// ─── DAILY TIME BLOCKS ───────────────────────────────────────────────────────

export const DAILY_STRUCTURE = [
  { time: "07:00", label: "Despertar + Oración Fajr", type: "prayer" },
  { time: "07:15", label: "Rutina matutina + desayuno", type: "meal" },
  { time: "07:30–09:00", label: "Bloque A — Estudio profundo (asignatura difícil)", type: "study", blockType: "deep-work" },
  { time: "09:00–14:00", label: "Clases en universidad", type: "class" },
  { time: "14:00", label: "Oración Dhuhr (~10 min)", type: "prayer" },
  { time: "14:10–15:00", label: "Comida + descanso", type: "meal" },
  { time: "15:00–17:00", label: "Bloque B — Estudio (asignatura difícil/media)", type: "study", blockType: "deep-work" },
  { time: "17:00", label: "Oración Asr (~10 min)", type: "prayer" },
  { time: "17:10–18:10", label: "Deporte (ejercicio + ducha)", type: "sport" },
  { time: "18:10–20:00", label: "Bloque C — Práctica (ejercicios/problemas)", type: "study", blockType: "practice" },
  { time: "20:30", label: "Oración Maghrib + cena", type: "prayer" },
  { time: "21:30–22:15", label: "Tiempo libre / familia", type: "rest" },
  { time: "22:15", label: "Oración Isha (~10 min)", type: "prayer" },
  { time: "22:30–23:30", label: "Bloque D — Repaso ligero", type: "study", blockType: "review" },
  { time: "00:00", label: "Dormir", type: "rest" },
];

// ─── UPCOMING DEADLINES (intermediate — before final exams) ──────────────────

export interface Deadline {
  date: string;       // ISO date
  label: string;
  subjectId: string;
  type: "parcial" | "entrega" | "presentacion" | "examen";
}

export const UPCOMING_DEADLINES: Deadline[] = [
  {
    date: "2026-03-25",
    label: "Parcial Estadística Tema 4 (~25 mar)",
    subjectId: "estadistica",
    type: "parcial",
  },
  {
    date: "2026-04-02",
    label: "Entrega mapa conceptual Dir. Estratégica (UD 2)",
    subjectId: "estrategica",
    type: "entrega",
  },
  {
    date: "2026-04-29",
    label: "Prueba Estadística Tema 5 (~29 abr)",
    subjectId: "estadistica",
    type: "parcial",
  },
  {
    date: "2026-05-13",
    label: "Prueba Estadística Tema 6 (~13 mayo)",
    subjectId: "estadistica",
    type: "parcial",
  },
  {
    date: "2026-05-15",
    label: "Presentación caso Nauterra — Empresa Familiar",
    subjectId: "familiar",
    type: "presentacion",
  },
];

// ─── CLASS SCHEDULE (real timetable) ─────────────────────────────────────────

export interface ClassSlot {
  day: "Lunes" | "Martes" | "Miércoles" | "Jueves" | "Viernes";
  start: string;
  end: string;
  subjectId: string;
  label: string;
}

export const CLASS_SCHEDULE: ClassSlot[] = [
  // Lunes
  { day: "Lunes", start: "10:00", end: "11:00", subjectId: "innovacion", label: "Gestión Innovación" },
  { day: "Lunes", start: "11:10", end: "12:30", subjectId: "emprendizaje", label: "Creación de Empresas" },
  { day: "Lunes", start: "12:40", end: "14:00", subjectId: "familiar", label: "Empresa Familiar" },
  // Martes
  { day: "Martes", start: "10:00", end: "11:00", subjectId: "estrategica", label: "Crec. y Desarrollo" },
  { day: "Martes", start: "11:10", end: "12:30", subjectId: "innovacion", label: "Gestión Innovación" },
  { day: "Martes", start: "12:40", end: "14:00", subjectId: "emprendizaje", label: "Creación de Empresas" },
  { day: "Martes", start: "16:00", end: "17:00", subjectId: "estadistica", label: "Estadística Aplicada" },
  // Miércoles
  { day: "Miércoles", start: "10:00", end: "11:00", subjectId: "consolidacion", label: "Consolidación" },
  { day: "Miércoles", start: "11:10", end: "12:30", subjectId: "estrategica", label: "Crec. y Desarrollo" },
  { day: "Miércoles", start: "12:40", end: "14:00", subjectId: "innovacion", label: "Gestión Innovación" },
  { day: "Miércoles", start: "16:00", end: "17:00", subjectId: "estadistica", label: "Estadística Aplicada" },
  // Jueves
  { day: "Jueves", start: "08:30", end: "10:00", subjectId: "estrategica", label: "Crec. y Desarrollo" },
  { day: "Jueves", start: "10:00", end: "11:00", subjectId: "familiar", label: "Empresa Familiar" },
  { day: "Jueves", start: "11:10", end: "12:30", subjectId: "consolidacion", label: "Consolidación" },
  { day: "Jueves", start: "17:10", end: "18:30", subjectId: "estadistica", label: "Estadística Aplicada" },
  // Viernes
  { day: "Viernes", start: "08:30", end: "10:00", subjectId: "consolidacion", label: "Consolidación" },
  { day: "Viernes", start: "10:00", end: "11:00", subjectId: "emprendizaje", label: "Creación de Empresas" },
  { day: "Viernes", start: "11:10", end: "12:30", subjectId: "familiar", label: "Empresa Familiar" },
  { day: "Viernes", start: "14:30", end: "15:50", subjectId: "estadistica", label: "Estadística Aplicada" },
];

// Macro, Econometría y Análisis Contable: asignaturas del 1er cuatrimestre
// repetidas. Sin clases programadas — solo tutorías con el profesor si hace falta.
export const SELF_STUDY_NOTE =
  "Macroeconomía, Econometría y Análisis Contable son asignaturas del 1er cuatrimestre. " +
  "No hay clases — estudio autónomo con el material disponible. Los profesores ofrecen tutorías.";

// ─── ANTI-BURNOUT RULES ──────────────────────────────────────────────────────

export const ANTI_BURNOUT_RULES = [
  "Máximo 5 horas de estudio profundo por día (no cuenta el tiempo en clase)",
  "Máximo 2 asignaturas difíciles por día — nunca las 3 seguidas",
  "El deporte es inamovible — mínimo 25 min de ejercicio real + ducha",
  "Domingo: solo repaso ligero (máx. 2h) o descanso total",
  "Si te distraes con YouTube: busca solo vídeos del ejercicio específico que estás haciendo, máx. 10 min",
  "Usa el método Pomodoro: 25 min de trabajo + 5 min descanso — 4 pomodoros = 30 min descanso",
  "No estudiar más de 1.5h sin levantarte aunque sea 5 minutos",
  "Si un tema no avanza en 20 min: cambiar de recurso (libro → ejercicio → examen anterior)",
  "Herramienta recomendada: Forest App (iOS/Android) para bloquear el móvil durante bloques de estudio",
  "Cada viernes noche: revisar qué has hecho en la semana y ajustar el plan del próximo lunes",
];

// ─── STUDY METHODOLOGY ───────────────────────────────────────────────────────

export const STUDY_METHODS = {
  quantitative: {
    title: "Método Cuantitativo (Econometría, Estadística, Consolidación, Macro, Análisis)",
    description: "Para asignaturas matemáticas, el objetivo es la automatización por repetición. No basta entender — hay que interiorizar hasta que el proceso sea automático.",
    phases: [
      {
        phase: "Fase 1: Comprensión (semanas 1–2 de cada tema)",
        steps: [
          "Leer el concepto/tema del apunte o libro (30 min)",
          "Resolver el ejemplo guiado del manual paso a paso (30 min)",
          "Hacer 2–3 problemas similares sin mirar la solución (45 min)",
          "Corregir y anotar en el Cuaderno de Errores lo que ha fallado (15 min)",
        ],
      },
      {
        phase: "Fase 2: Práctica (semanas 3+ y hasta el examen)",
        steps: [
          "Hacer exámenes anteriores completos en tiempo real",
          "Sin solución delante — corregir al final",
          "Priorizar los tipos de ejercicios que más aparecen",
          "Repetir los ejercicios fallados al día siguiente",
        ],
      },
      {
        phase: "Fase 3: Última semana antes del examen",
        steps: [
          "Solo exámenes anteriores — no repasar teoría nueva",
          "Revisar el Cuaderno de Errores",
          "Hacer al menos 2 simulacros en tiempo real",
        ],
      },
    ],
    keyRule:
      "Regla de oro: si pasas más de 20 min bloqueado en un ejercicio, mira la solución, entiéndela, y hazlo de nuevo al día siguiente.",
  },
  theory: {
    title: "Método Teórico (Dirección Estratégica)",
    description: "Tu punto fuerte. Lectura rápida + active recall es suficiente para estas asignaturas.",
    phases: [
      {
        phase: "Ciclo semanal",
        steps: [
          "Leer la unidad con lectura activa (subrayar solo lo esencial) — 40 min",
          "Hacer un mapa conceptual de la UD — 20 min",
          "Active recall: cerrar el libro y explicar el tema en voz alta o escribirlo — 15 min",
          "Revisar los mapas de las semanas anteriores (5 min)",
        ],
      },
    ],
    keyRule: "No sobreestudiar. Con 3h/semana bien usadas es suficiente para Dir. Estratégica.",
  },
  elective: {
    title: "Método Optativas (Gestión Innovación, Emprendizaje, Empresa Familiar)",
    description: "El tiempo es escaso. La estrategia es eficiencia máxima con el mínimo esfuerzo.",
    phases: [
      {
        phase: "Estrategia",
        steps: [
          "Asistir a clase (la nota continua vale mucho en estas asignaturas)",
          "Repasar notas el mismo día de clase (20 min — mientras lo recuerdas)",
          "Completar tareas a tiempo — no acumularlas",
          "Preparar el examen final 2 semanas antes, no antes",
        ],
      },
    ],
    keyRule: "Empresa Familiar: solo asistencia + 30 min/semana de tareas. Ni un minuto más.",
  },
};

// ─── NOTION SETUP GUIDE ──────────────────────────────────────────────────────

export const NOTION_SETUP_GUIDE = {
  steps: [
    "Ir a notion.so/my-integrations → Crear nueva integración → Copiar el token",
    "Crear una base de datos en Notion con estas propiedades: Nombre (Título), Fecha (Date), Tipo (Select: Examen / Tarea / Clase), Asignatura (Select con las 9 asignaturas)",
    "Añadir la integración a la base de datos: abrir la BD → '...' → Conexiones → seleccionar tu integración",
    "Pegar el token y el ID de la base de datos en la pestaña 'Notion Sync' de esta app",
    "La app calculará automáticamente la prioridad de cada asignatura basándose en los días hasta cada examen",
  ],
  databaseIdHowTo:
    "El ID de la base de datos está en la URL de Notion: notion.so/tu-workspace/[ESTE-ES-EL-ID]?v=...",
  recommendedTools: [
    {
      name: "Forest App",
      purpose: "Bloquear el móvil durante el estudio (Pomodoro)",
      free: false,
      priority: 1,
    },
    {
      name: "Notion Calendar",
      purpose: "Visualizar exámenes y tareas en un calendario integrado con Notion",
      free: true,
      priority: 2,
    },
    {
      name: "Toggl Track",
      purpose: "Medir el tiempo real de estudio por asignatura",
      free: true,
      priority: 3,
    },
    {
      name: "Anki",
      purpose: "Tarjetas de repaso espaciado para fórmulas y conceptos",
      free: true,
      priority: 4,
    },
  ],
};

// ─── CFI / BLOOMBERG NOTE ────────────────────────────────────────────────────

export const SECONDARY_GOALS_NOTE = {
  title: "Bloomberg Market Concepts (BMC) & CFI Financial Modeling",
  priority: "SECUNDARIO — Solo si la universidad está controlada",
  strategy: [
    "CFI ofrece 50% de descuento automático con email institucional (.eus). Solicitar en cuanto tengas un hueco.",
    "CFI también ofrece becas completas (Financial Aid) — convocatoria enero y julio. Solicitar en julio.",
    "Bloomberg Market Concepts (~8h de contenido): hacerlo en vacaciones de Semana Santa o en julio.",
    "No empezar ninguna de las dos certificaciones hasta que pasen los exámenes de mayo.",
    "Coursera: IESE 'Unravel Financial Statements' y Bocconi 'Private Equity' son gratuitos con auditoría.",
  ],
};

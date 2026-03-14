/**
 * StudyPlanDocument — Printable study plan for a 9-subject ADE semester
 * Student: UPV/EHU · Grado en ADE · Cuatrimestre 2 · 2025-26
 * Generated: March 2026
 */

import { SUBJECTS, STUDY_METHODS, WEEKLY_ROTATION, DAILY_STRUCTURE, ANTI_BURNOUT_RULES, NOTION_SETUP_GUIDE, SECONDARY_GOALS_NOTE, EXAM_TIMELINE, getDaysUntilExam } from "@/data/studyPlanData";
import SubjectPriorityChart from "./SubjectPriorityChart";
import WeeklyScheduleTable, { DailyStructureTable } from "./WeeklyScheduleTable";
import ExamCountdown from "./ExamCountdown";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { NotionItem } from "./NotionIntegration";

interface Props {
  notionOverrides?: NotionItem[];
}

const difficultyBadge: Record<string, string> = {
  "hard-quantitative": "bg-red-100 text-red-800",
  "medium-theory": "bg-blue-100 text-blue-800",
  "light-elective": "bg-green-100 text-green-800",
};
const difficultyLabel: Record<string, string> = {
  "hard-quantitative": "Cuantitativa difícil",
  "medium-theory": "Teoría media",
  "light-elective": "Optativa",
};

export default function StudyPlanDocument({ notionOverrides: _notionOverrides }: Props) {
  const today = new Date().toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div id="study-plan-print" className="space-y-10 text-gray-900 print:space-y-6">

      {/* ══ SECCIÓN 0: PORTADA ══════════════════════════════════════════════ */}
      <section className="print-no-break rounded-xl border border-gray-200 bg-gradient-to-br from-forest/5 to-burnt/5 p-8 print:border-0 print:p-0 print:bg-transparent">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Plan de Estudio Académico — Semestre 2 · 2025/26
          </p>
          <h1 className="text-3xl font-serif text-forest sm:text-4xl print:text-3xl">
            Sistema de Estudio para 9 Asignaturas
          </h1>
          <p className="text-lg text-muted-foreground">
            Grado en ADE · UPV/EHU · Facultad de Economía y Empresa
          </p>
          <Separator className="my-3" />
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
            <span><strong>Asignaturas:</strong> 9 (carga pesada)</span>
            <span><strong>Primer examen:</strong> 19 mayo 2026 (Estadística Aplicada)</span>
            <span><strong>Último examen:</strong> 24 junio 2026 (Macroeconomía)</span>
            <span><strong>Generado:</strong> {today}</span>
          </div>
          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2">
              <p className="font-semibold text-red-800">Cuantitativas (5)</p>
              <p className="text-xs text-red-700">Econometría · Estadística · Consolidación · Macro · Análisis Contable</p>
            </div>
            <div className="rounded-lg bg-blue-50 border border-blue-200 px-3 py-2">
              <p className="font-semibold text-blue-800">Teoría (1)</p>
              <p className="text-xs text-blue-700">Dirección Estratégica</p>
            </div>
            <div className="rounded-lg bg-green-50 border border-green-200 px-3 py-2">
              <p className="font-semibold text-green-800">Optativas (3)</p>
              <p className="text-xs text-green-700">Gestión Innovación · Emprendizaje · Empresa Familiar</p>
            </div>
          </div>
          <div className="mt-3 rounded-md bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
            <strong>Contexto clave:</strong> Macro, Econometría y Análisis Contable son del 1er cuatrimestre y no tienen clases presenciales — estudio autónomo con tutorías disponibles. Consolidación y Estadística sí tienen clases regulares. La carga es alta pero viable con un sistema organizado.
          </div>
        </div>
      </section>

      {/* ══ SECCIÓN 1: CUENTA ATRÁS DE EXÁMENES ════════════════════════════ */}
      <section className="print-page-break print-no-break">
        <h2 className="text-2xl font-serif text-forest mb-1">1. Cuenta Atrás</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Parciales intermedios y exámenes finales ordenados por proximidad. Los más cercanos exigen preparación inmediata.
        </p>
        <ExamCountdown />
      </section>

      {/* ══ SECCIÓN 2: PLAN ESTRATÉGICO ACADÉMICO ═══════════════════════════ */}
      <section className="print-page-break">
        <h2 className="text-2xl font-serif text-forest mb-1">2. Plan Estratégico Académico</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Horas semanales recomendadas por asignatura, ordenadas por prioridad.
        </p>

        {/* Priority chart */}
        <div className="mb-6">
          <SubjectPriorityChart />
        </div>

        {/* Subject table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200 print-no-break">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="py-2 px-3 text-left font-semibold text-gray-700">#</th>
                <th className="py-2 px-3 text-left font-semibold text-gray-700">Asignatura</th>
                <th className="py-2 px-3 text-left font-semibold text-gray-700">Tipo</th>
                <th className="py-2 px-3 text-center font-semibold text-gray-700">h/sem</th>
                <th className="py-2 px-3 text-left font-semibold text-gray-700">Examen</th>
                <th className="py-2 px-3 text-left font-semibold text-gray-700">Evaluación</th>
                <th className="py-2 px-3 text-left font-semibold text-gray-700">Asistencia</th>
              </tr>
            </thead>
            <tbody>
              {SUBJECTS.sort((a, b) => b.hoursPerWeek - a.hoursPerWeek).map((s, i) => {
                const days = s.examDate ? getDaysUntilExam(s.examDate) : null;
                return (
                  <tr key={s.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="py-2 px-3 text-gray-400 font-mono text-xs">{i + 1}</td>
                    <td className="py-2 px-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-2.5 w-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: s.color }} />
                        <span className="font-medium text-gray-900">{s.name}</span>
                      </div>
                    </td>
                    <td className="py-2 px-3">
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${difficultyBadge[s.difficulty]}`}>
                        {difficultyLabel[s.difficulty]}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-center font-bold text-gray-800">{s.hoursPerWeek}h</td>
                    <td className="py-2 px-3 text-xs text-gray-600">
                      {s.examDate
                        ? `${new Date(s.examDate).toLocaleDateString("es-ES", { day: "numeric", month: "short" })} (${days}d)`
                        : "Sin examen final"}
                    </td>
                    <td className="py-2 px-3 text-xs text-gray-600">
                      {s.evaluation.continuous > 0 && `${s.evaluation.continuous}% continua`}
                      {s.evaluation.continuous > 0 && s.evaluation.finalExam > 0 && " + "}
                      {s.evaluation.finalExam > 0 && `${s.evaluation.finalExam}% examen`}
                    </td>
                    <td className="py-2 px-3 text-xs">
                      {s.attendanceRequired
                        ? <span className="text-green-700 font-medium">Obligatoria</span>
                        : <span className="text-gray-400">Opcional</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Strategic notes */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 print-no-break">
          <div className="rounded-lg bg-orange-50 border border-orange-200 p-4 text-sm">
            <h4 className="font-semibold text-orange-900 mb-2">¿Estudiar varios temas por día o uno entero?</h4>
            <p className="text-orange-800">
              <strong>Siempre varios</strong> — 2–3 asignaturas diferentes por día. El cerebro consolida mejor con variedad y evita la saturación. Un día entero con una sola asignatura genera fatiga y peor retención.
            </p>
          </div>
          <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm">
            <h4 className="font-semibold text-blue-900 mb-2">Asignaturas que funcionan principalmente con exámenes</h4>
            <p className="text-blue-800">
              Econometría, Estadística y Macro dependen principalmente de <strong>práctica de exámenes anteriores</strong>, no de releer teoría. A partir de la 3ª semana de preparación, el 80% del tiempo debe ser hacer exámenes.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECCIÓN 3: METODOLOGÍA DE ESTUDIO ══════════════════════════════ */}
      <section className="print-page-break">
        <h2 className="text-2xl font-serif text-forest mb-1">3. Metodología de Estudio</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Un método diferente para cada tipo de asignatura, optimizado para tus fortalezas (lectura rápida, background médico) y debilidades (matemáticas requieren repetición).
        </p>

        <div className="space-y-6">
          {/* Quantitative */}
          <div className="rounded-xl border border-red-200 bg-red-50/50 p-5 print-no-break">
            <h3 className="text-lg font-semibold text-red-900 mb-1">{STUDY_METHODS.quantitative.title}</h3>
            <p className="text-sm text-red-800 mb-3">{STUDY_METHODS.quantitative.description}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {STUDY_METHODS.quantitative.phases.map((phase, i) => (
                <div key={i} className="rounded-lg bg-white border border-red-200 p-3">
                  <p className="font-semibold text-xs text-red-700 mb-2">{phase.phase}</p>
                  <ul className="space-y-1">
                    {phase.steps.map((step, j) => (
                      <li key={j} className="text-xs text-gray-700 leading-snug">• {step}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded bg-red-100 border border-red-200 px-3 py-2 text-xs font-medium text-red-900">
              ⚡ {STUDY_METHODS.quantitative.keyRule}
            </div>
          </div>

          {/* Theory */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 print-no-break">
            <h3 className="text-lg font-semibold text-blue-900 mb-1">{STUDY_METHODS.theory.title}</h3>
            <p className="text-sm text-blue-800 mb-3">{STUDY_METHODS.theory.description}</p>
            <div className="rounded-lg bg-white border border-blue-200 p-3">
              {STUDY_METHODS.theory.phases[0].steps.map((step, j) => (
                <p key={j} className="text-xs text-gray-700 leading-relaxed">• {step}</p>
              ))}
            </div>
            <div className="mt-3 rounded bg-blue-100 border border-blue-200 px-3 py-2 text-xs font-medium text-blue-900">
              ⚡ {STUDY_METHODS.theory.keyRule}
            </div>
          </div>

          {/* Elective */}
          <div className="rounded-xl border border-green-200 bg-green-50/50 p-5 print-no-break">
            <h3 className="text-lg font-semibold text-green-900 mb-1">{STUDY_METHODS.elective.title}</h3>
            <p className="text-sm text-green-800 mb-3">{STUDY_METHODS.elective.description}</p>
            <div className="rounded-lg bg-white border border-green-200 p-3">
              {STUDY_METHODS.elective.phases[0].steps.map((step, j) => (
                <p key={j} className="text-xs text-gray-700 leading-relaxed">• {step}</p>
              ))}
            </div>
            <div className="mt-3 rounded bg-green-100 border border-green-200 px-3 py-2 text-xs font-medium text-green-900">
              ⚡ {STUDY_METHODS.elective.keyRule}
            </div>
          </div>
        </div>

        {/* Per-subject method detail */}
        <div className="mt-6 print-no-break">
          <h3 className="text-base font-semibold text-gray-800 mb-3">Método detallado por asignatura</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECTS.filter(s => s.difficulty === "hard-quantitative").map((s) => (
              <div key={s.id} className="rounded-lg border border-gray-200 bg-white p-3 text-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: s.color }} />
                  <span className="font-semibold text-gray-900">{s.nameShort}</span>
                </div>
                <ul className="space-y-1">
                  {s.studyMethod.steps.map((step, j) => (
                    <li key={j} className="text-gray-600 leading-snug">{step}</li>
                  ))}
                </ul>
                <p className="mt-2 text-gray-400 italic">{s.studyMethod.antiDistraction}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECCIÓN 4: HORARIO SEMANAL ══════════════════════════════════════ */}
      <section className="print-page-break">
        <h2 className="text-2xl font-serif text-forest mb-1">4. Horario Semanal</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Horario adaptado a oraciones (5 diarias), deporte (1h), y horario de clases real. Bloques de estudio profundo: 07:30–09:00, 15:00–17:00, 18:10–20:00, 22:30–23:30.
        </p>

        {/* Class schedule */}
        <div className="mb-6 rounded-lg border border-gray-200 overflow-hidden print-no-break">
          <div className="bg-forest px-4 py-2">
            <h3 className="text-sm font-semibold text-white">Horario de clases presenciales</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {["Hora", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].map((h) => (
                    <th key={h} className="py-2 px-3 text-left font-semibold text-gray-700 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { time: "08:30–10:00", lunes: "", martes: "", miercoles: "", jueves: "Dir. Estratégica", viernes: "Consolidación" },
                  { time: "10:00–11:00", lunes: "Gest. Innovación", martes: "Dir. Estratégica", miercoles: "Consolidación", jueves: "Empresa Familiar", viernes: "Emprendizaje" },
                  { time: "11:10–12:30", lunes: "Emprendizaje", martes: "Gest. Innovación", miercoles: "Dir. Estratégica", jueves: "Consolidación", viernes: "Empresa Familiar" },
                  { time: "12:40–14:00", lunes: "Empresa Familiar", martes: "Emprendizaje", miercoles: "Gest. Innovación", jueves: "—", viernes: "—" },
                  { time: "14:30–15:50", lunes: "—", martes: "—", miercoles: "—", jueves: "—", viernes: "Estadística Apl." },
                  { time: "16:00–17:00", lunes: "—", martes: "Estadística Apl.", miercoles: "Estadística Apl.", jueves: "—", viernes: "—" },
                  { time: "17:10–18:30", lunes: "—", martes: "—", miercoles: "—", jueves: "Estadística Apl.", viernes: "—" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 last:border-0">
                    <td className="py-1.5 px-3 font-mono text-gray-500 whitespace-nowrap">{row.time}</td>
                    {[row.lunes, row.martes, row.miercoles, row.jueves, row.viernes].map((cell, j) => (
                      <td key={j} className="py-1.5 px-3">
                        {cell && cell !== "—" ? (
                          <span className="inline-block rounded bg-forest/10 text-forest px-1.5 py-0.5 text-xs">{cell}</span>
                        ) : (
                          <span className="text-gray-200">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 px-4 py-2 text-xs text-amber-800 border-t border-amber-200">
            <strong>Nota:</strong> Macro, Econometría y Análisis Contable son del 1er cuatrimestre. Sin clases — estudio autónomo. Los profesores ofrecen tutorías.
          </div>
        </div>

        {/* Daily rhythm */}
        <div className="mb-6 print-no-break">
          <h3 className="text-base font-semibold text-gray-800 mb-3">Ritmo diario (lunes a viernes)</h3>
          <DailyStructureTable />
        </div>

        {/* Weekly rotation */}
        <div className="print-no-break">
          <h3 className="text-base font-semibold text-gray-800 mb-1">Rotación semanal de asignaturas</h3>
          <p className="text-xs text-gray-500 mb-3">
            Los bloques A–D corresponden a los bloques de estudio del ritmo diario. Los días con clase a las 08:30 (Jueves/Viernes), el Bloque A se cancela.
          </p>
          <WeeklyScheduleTable />
        </div>
      </section>

      {/* ══ SECCIÓN 5: SISTEMA DE ROTACIÓN Y FASES DE PREPARACIÓN ══════════ */}
      <section className="print-page-break">
        <h2 className="text-2xl font-serif text-forest mb-1">5. Fases de Preparación por Período</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Cómo evoluciona el estudio desde ahora hasta los exámenes. Marzo y abril son meses de tranquilidad relativa — son clave para no llegar saturado en mayo.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 print-no-break">
          {[
            {
              period: "Marzo (ahora)",
              label: "Construir base",
              color: "border-blue-300 bg-blue-50",
              headerColor: "text-blue-900",
              focus: [
                "Estadística: prepara bien los parciales (Tema 4 ≈ 25 mar)",
                "Entrega mapa conceptual Dir. Estratégica (2 abr)",
                "Consolidación: ir a clase y hacer los ejercicios del aula",
                "Econometría + Macro + Análisis: 1–2h de repaso por semana para mantener el contexto",
                "Optativas: asistir y hacer tareas a tiempo",
              ],
            },
            {
              period: "Abril",
              label: "Acelerar",
              color: "border-yellow-300 bg-yellow-50",
              headerColor: "text-yellow-900",
              focus: [
                "Estadística: parcial Tema 5 (~29 abr) — preparar con exámenes anteriores",
                "Consolidación: incrementar práctica (examen 29 mayo, queda poco)",
                "Econometría: empezar ciclo completo de exámenes anteriores",
                "Macro: capítulos Blanchard + gráficos IS-LM, IS-LM-PC",
                "Presentación Empresa Familiar: caso Nauterra (15 mayo) — no dejarlo para el final",
              ],
            },
            {
              period: "Mayo (exámenes: Estadística 19, Consolidación 29)",
              label: "Alta intensidad",
              color: "border-orange-300 bg-orange-50",
              headerColor: "text-orange-900",
              focus: [
                "Semana previa a cada examen: SOLO exámenes anteriores — sin teoría nueva",
                "Estadística 19 mayo: preparación completada en semana del 12–16 mayo",
                "Consolidación 29 mayo: preparación del 20–28 mayo",
                "No descuidar Econometría y Macro aunque no sean inminentes",
                "Gestión Innovación: examen 4 junio — preparar en la semana del 26–31 mayo",
              ],
            },
            {
              period: "Junio (Innovación 4, Análisis 17, Econometría 18, Macro 24)",
              label: "Sprint final",
              color: "border-red-300 bg-red-50",
              headerColor: "text-red-900",
              focus: [
                "Gestión Innovación 4 jun: 2 semanas de preparación — los conceptos vistos en clase",
                "Análisis Contable 17 jun + Econometría 18 jun: están seguidos — tener ambas al 100% semanas antes",
                "Macroeconomía 24 jun: último examen — aprovechar los días después del 18 para un sprint final",
                "Estrategia: Análisis y Econometría el mismo día casi — no dejar para última hora",
                "Descanso activo entre exámenes — no estudiar el día antes del examen, solo repasar errores",
              ],
            },
          ].map((phase) => (
            <div key={phase.period} className={`rounded-xl border p-4 ${phase.color}`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">{phase.period}</p>
              <h4 className={`text-base font-semibold mb-2 ${phase.headerColor}`}>{phase.label}</h4>
              <ul className="space-y-1">
                {phase.focus.map((item, i) => (
                  <li key={i} className="text-xs text-gray-700 leading-snug">• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Phase timeline for exams */}
        <div className="mt-4 print-no-break">
          <h3 className="text-base font-semibold text-gray-800 mb-2">Preparación ideal por examen</h3>
          <div className="space-y-2">
            {EXAM_TIMELINE.map((s) => {
              const days = getDaysUntilExam(s.examDate!);
              const weeks8Start = new Date(s.examDate!);
              weeks8Start.setDate(weeks8Start.getDate() - 56);
              const weeks4Start = new Date(s.examDate!);
              weeks4Start.setDate(weeks4Start.getDate() - 28);
              const weeks1Start = new Date(s.examDate!);
              weeks1Start.setDate(weeks1Start.getDate() - 7);
              const fmt = (d: Date) => d.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
              return (
                <div key={s.id} className="flex items-center gap-2 text-xs flex-wrap">
                  <span className="inline-block h-3 w-3 rounded-sm flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="font-semibold text-gray-900 w-36 shrink-0">{s.nameShort}</span>
                  <span className="text-gray-400">Inicio sólido: {fmt(weeks8Start)}</span>
                  <span className="text-orange-600">Fase exámenes: {fmt(weeks4Start)}</span>
                  <span className="text-red-700 font-semibold">Solo repaso: {fmt(weeks1Start)}</span>
                  <Badge variant={days <= 30 ? "destructive" : days <= 60 ? "default" : "outline"} className="text-xs ml-auto">
                    {days}d
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ SECCIÓN 6: SISTEMA ANTI-BURNOUT ════════════════════════════════ */}
      <section className="print-page-break print-no-break">
        <h2 className="text-2xl font-serif text-forest mb-1">6. Sistema Anti-Burnout</h2>
        <p className="text-sm text-muted-foreground mb-4">
          9 asignaturas con exámenes en 5 semanas es una maratón. La consistencia a largo plazo vale más que el esprint puntual.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {ANTI_BURNOUT_RULES.map((rule, i) => (
            <div key={i} className="flex gap-2 rounded-lg border border-gray-200 bg-white p-3 text-sm">
              <span className="text-2xl leading-none">
                {["⏱️","🧠","🏃","😴","📱","🍅","🚶","🔄","📱","📊"][i] || "✓"}
              </span>
              <span className="text-gray-700 text-xs leading-snug">{rule}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 print-no-break">
          <div className="rounded-lg bg-purple-50 border border-purple-200 p-4">
            <h4 className="font-semibold text-purple-900 text-sm mb-2">Protocolo ante bloqueo</h4>
            <ol className="text-xs text-purple-800 space-y-1 list-decimal list-inside">
              <li>Si llevas &gt;20 min bloqueado: mira la solución, entiéndela</li>
              <li>Haz el ejercicio de nuevo al día siguiente sin mirar</li>
              <li>Si el tema no avanza: cambia de recurso (libro → ejercicio → examen anterior)</li>
              <li>Si la sesión completa va mal: cambia de asignatura, no te quedes bloqueado</li>
            </ol>
          </div>
          <div className="rounded-lg bg-teal-50 border border-teal-200 p-4">
            <h4 className="font-semibold text-teal-900 text-sm mb-2">Check semanal (viernes noche)</h4>
            <ul className="text-xs text-teal-800 space-y-1">
              <li>☐ ¿He cubierto todas las asignaturas esta semana?</li>
              <li>☐ ¿He hecho al menos 1 examen anterior de las prioritarias?</li>
              <li>☐ ¿He hecho deporte todos los días?</li>
              <li>☐ ¿He respetado las 5 oraciones?</li>
              <li>☐ ¿Qué asignatura necesita más atención la próxima semana?</li>
              <li>☐ ¿Hay parciales o entregas la próxima semana?</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ══ SECCIÓN 7: GUÍA NOTION + HERRAMIENTAS ═══════════════════════════ */}
      <section className="print-page-break print-no-break">
        <h2 className="text-2xl font-serif text-forest mb-1">7. Sistema Notion + Herramientas</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Un sistema mínimo pero efectivo para no perder de vista ninguna tarea ni examen.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Configuración Notion (5 pasos)</h3>
            <ol className="space-y-2">
              {NOTION_SETUP_GUIDE.steps.map((step, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-700">
                  <span className="font-bold text-forest flex-shrink-0">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 rounded bg-gray-50 border border-gray-200 px-3 py-2 text-xs text-gray-600">
              <strong>ID de BD:</strong> {NOTION_SETUP_GUIDE.databaseIdHowTo}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Herramientas recomendadas</h3>
            <div className="space-y-2">
              {NOTION_SETUP_GUIDE.recommendedTools.map((tool) => (
                <div key={tool.name} className="flex items-start gap-2 text-xs">
                  <span className="font-bold text-gray-400 w-4">#{tool.priority}</span>
                  <div>
                    <span className="font-semibold text-gray-900">{tool.name}</span>
                    {tool.free && <Badge variant="outline" className="ml-1 text-xs py-0 px-1">Gratis</Badge>}
                    <p className="text-gray-500">{tool.purpose}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECCIÓN 8: OBJETIVOS SECUNDARIOS ════════════════════════════════ */}
      <section className="print-page-break print-no-break">
        <h2 className="text-2xl font-serif text-forest mb-1">8. Objetivos Secundarios (Post-Exámenes)</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Bloomberg y CFI son objetivos válidos. Pero la universidad es la prioridad absoluta este cuatrimestre.
        </p>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <div className="flex items-start gap-3 mb-3">
            <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 text-xs">{SECONDARY_GOALS_NOTE.priority}</Badge>
            <h3 className="font-semibold text-gray-900">{SECONDARY_GOALS_NOTE.title}</h3>
          </div>
          <ul className="space-y-2">
            {SECONDARY_GOALS_NOTE.strategy.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700">
                <span className="text-gray-400 flex-shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══ FOOTER ══════════════════════════════════════════════════════════ */}
      <Separator />
      <div className="rounded-xl bg-forest p-6 text-center text-white">
        <p className="text-xl font-serif">
          &ldquo;Sistema mínimo viable para aprobar las 9 asignaturas.&rdquo;
        </p>
        <p className="mt-2 text-sm text-forest-light opacity-80">
          Consistencia &gt; Intensidad · Varios temas por día · Exámenes anteriores como herramienta principal
        </p>
        <p className="mt-1 text-xs opacity-60">
          Generado el {today} · Actualizar prioridades cada semana en la pestaña Notion Sync
        </p>
      </div>
    </div>
  );
}

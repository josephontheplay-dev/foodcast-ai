import {
  SUBJECTS,
  WEEKLY_ROTATION,
  DAILY_STRUCTURE,
  UPCOMING_DEADLINES,
  EXAM_TIMELINE,
  getDaysUntilExam,
} from "@/data/studyPlanData";
import type { NotionItem } from "./NotionIntegration";

interface Props {
  notionOverrides?: NotionItem[];
}

const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

function urgencyColor(days: number) {
  if (days <= 14) return { bg: "bg-red-50", border: "border-red-300", text: "text-red-700", badge: "bg-red-100 text-red-800" };
  if (days <= 30) return { bg: "bg-orange-50", border: "border-orange-300", text: "text-orange-700", badge: "bg-orange-100 text-orange-800" };
  if (days <= 60) return { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700", badge: "bg-yellow-100 text-yellow-800" };
  return { bg: "bg-white", border: "border-gray-200", text: "text-gray-500", badge: "bg-gray-100 text-gray-600" };
}

function SubjectDot({ color }: { color: string }) {
  return <span className="inline-block h-2.5 w-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />;
}

export default function StudyPlanDocument({ notionOverrides: _n }: Props) {
  const today = new Date();
  const dayIndex = today.getDay(); // 0=Sun
  const dayName = DAY_NAMES[dayIndex];
  const todayRotation = WEEKLY_ROTATION.find((r) => r.day === dayName);

  const studyBlocks = DAILY_STRUCTURE.filter((b) => b.type === "study");

  const upcomingDeadlines = UPCOMING_DEADLINES
    .map((d) => ({ ...d, days: getDaysUntilExam(d.date) }))
    .filter((d) => d.days >= 0 && d.days <= 60)
    .sort((a, b) => a.days - b.days);

  const exams = EXAM_TIMELINE.map((s) => ({ ...s, days: getDaysUntilExam(s.examDate!) }));
  const nextExam = exams[0];

  const blockLabels: Record<string, string> = {
    blockA: "07:30 – 09:00",
    blockB: "15:00 – 17:00",
    blockC: "18:10 – 20:00",
    blockD: "22:30 – 23:30",
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">

      {/* ── HOY ─────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-baseline gap-3 mb-3">
          <h2 className="text-xl font-semibold text-gray-900">Hoy — {dayName}</h2>
          <span className="text-sm text-gray-400">
            {today.toLocaleDateString("es-ES", { day: "numeric", month: "long" })}
          </span>
        </div>

        {todayRotation ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {(["blockA", "blockB", "blockC", "blockD"] as const).map((block) => {
              const content = todayRotation[block];
              const isRest = content === "Descanso" || content === "Libre";
              return (
                <div
                  key={block}
                  className={`rounded-lg border px-4 py-3 flex items-start gap-3 ${
                    isRest
                      ? "border-gray-100 bg-gray-50"
                      : "border-forest/20 bg-forest/5"
                  }`}
                >
                  <div className="flex-shrink-0 text-xs font-mono text-gray-400 pt-0.5 w-28">
                    {blockLabels[block]}
                  </div>
                  <div className={`text-sm font-medium ${isRest ? "text-gray-400" : "text-gray-800"}`}>
                    {content}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-500">
            Domingo — repaso ligero máx. 2h o descanso total.
          </div>
        )}
      </section>

      {/* ── PRÓXIMOS ─────────────────────────────────────────────── */}
      {upcomingDeadlines.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Próximos</h2>
          <div className="space-y-2">
            {upcomingDeadlines.map((d) => {
              const subject = SUBJECTS.find((s) => s.id === d.subjectId);
              const u = urgencyColor(d.days);
              return (
                <div
                  key={d.date + d.label}
                  className={`rounded-lg border ${u.border} ${u.bg} px-4 py-2.5 flex items-center gap-3`}
                >
                  {subject && <SubjectDot color={subject.color} />}
                  <span className="text-sm text-gray-800 flex-1">{d.label}</span>
                  <span className={`text-xs font-semibold rounded px-2 py-0.5 ${u.badge}`}>
                    {d.days === 0 ? "Hoy" : `${d.days}d`}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── EXÁMENES ─────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Exámenes</h2>

        {/* Next exam — destacado */}
        {nextExam && (
          <div className={`rounded-xl border-2 ${urgencyColor(nextExam.days).border} px-5 py-4 mb-3 flex items-center gap-4`}>
            <div
              className="text-4xl font-bold tabular-nums leading-none"
              style={{ color: nextExam.color }}
            >
              {nextExam.days}
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">días</p>
              <p className="font-semibold text-gray-900">{nextExam.name}</p>
              <p className="text-xs text-gray-500">
                {new Date(nextExam.examDate!).toLocaleDateString("es-ES", { day: "numeric", month: "long" })}
                {" · "}{nextExam.hoursPerWeek}h/semana
              </p>
            </div>
          </div>
        )}

        {/* Rest of exams */}
        <div className="space-y-2">
          {exams.slice(1).map((s) => {
            const u = urgencyColor(s.days);
            return (
              <div
                key={s.id}
                className={`rounded-lg border ${u.border} ${u.bg} px-4 py-2.5 flex items-center gap-3`}
              >
                <SubjectDot color={s.color} />
                <span className="text-sm font-medium text-gray-800 flex-1">{s.nameShort}</span>
                <span className="text-xs text-gray-400">
                  {new Date(s.examDate!).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}
                </span>
                <span className={`text-xs font-semibold rounded px-2 py-0.5 ${u.badge}`}>
                  {s.days}d
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── ASIGNATURAS — qué hacer ────────────────────────────────── */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Cómo estudiar cada asignatura</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.sort((a, b) => b.hoursPerWeek - a.hoursPerWeek).map((s) => (
            <div key={s.id} className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="flex items-center gap-2 mb-2">
                <SubjectDot color={s.color} />
                <span className="font-semibold text-sm text-gray-900">{s.nameShort}</span>
                <span className="ml-auto text-xs text-gray-400">{s.hoursPerWeek}h/sem</span>
              </div>
              <ol className="space-y-1">
                {s.studyMethod.steps.slice(0, 3).map((step, i) => (
                  <li key={i} className="text-xs text-gray-600 leading-snug">{step}</li>
                ))}
              </ol>
              {s.studyMethod.antiDistraction && (
                <p className="mt-2 text-xs text-gray-400 italic leading-snug border-t border-gray-100 pt-2">
                  {s.studyMethod.antiDistraction}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── RITMO DIARIO ────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Ritmo diario</h2>
        <div className="rounded-lg border border-gray-200 overflow-hidden">
          {studyBlocks.map((b, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-4 py-2.5 border-b border-gray-100 last:border-0 bg-forest/5"
            >
              <span className="font-mono text-xs text-gray-400 w-32 shrink-0">{b.time}</span>
              <span className="text-sm font-medium text-gray-800">{b.label}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

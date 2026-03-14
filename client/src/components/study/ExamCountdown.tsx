import { EXAM_TIMELINE, UPCOMING_DEADLINES, getDaysUntilExam } from "@/data/studyPlanData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

function urgencyVariant(days: number): "destructive" | "default" | "secondary" | "outline" {
  if (days <= 30) return "destructive";
  if (days <= 60) return "default";
  return "outline";
}

function urgencyLabel(days: number): string {
  if (days <= 14) return "¡URGENTE!";
  if (days <= 30) return "Crítico";
  if (days <= 60) return "Próximo";
  return "Tiempo";
}

function urgencyBg(days: number): string {
  if (days <= 14) return "border-red-300 bg-red-50";
  if (days <= 30) return "border-orange-300 bg-orange-50";
  if (days <= 60) return "border-yellow-300 bg-yellow-50";
  return "border-gray-200 bg-white";
}

// Progress bar: 100 = 120 days away, 0 = 0 days away
function daysToProgress(days: number): number {
  return Math.max(0, Math.min(100, (days / 120) * 100));
}

export default function ExamCountdown() {
  const exams = EXAM_TIMELINE.map((s) => ({
    ...s,
    days: getDaysUntilExam(s.examDate!),
  }));

  const deadlines = UPCOMING_DEADLINES.map((d) => ({
    ...d,
    days: getDaysUntilExam(d.date),
  })).filter((d) => d.days >= 0);

  return (
    <div className="space-y-6">
      {/* Upcoming intermediate deadlines */}
      {deadlines.length > 0 && (
        <div>
          <h4 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Entregas y parciales próximos
          </h4>
          <div className="flex flex-wrap gap-2">
            {deadlines.map((d) => (
              <div
                key={d.date + d.label}
                className={cn(
                  "rounded-lg border px-3 py-2 text-sm flex items-center gap-2",
                  urgencyBg(d.days)
                )}
              >
                <span
                  className={cn(
                    "inline-block h-2 w-2 rounded-full flex-shrink-0",
                    d.days <= 14 ? "bg-red-500" : d.days <= 30 ? "bg-orange-400" : "bg-yellow-400"
                  )}
                />
                <span className="font-medium text-gray-800">{d.label}</span>
                <Badge variant={urgencyVariant(d.days)} className="ml-auto text-xs">
                  {d.days === 0 ? "Hoy" : `${d.days}d`}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Final exam countdown cards */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Exámenes finales
        </h4>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exams.map((s) => (
            <Card
              key={s.id}
              className={cn(
                "border transition-shadow hover:shadow-md print-no-break",
                urgencyBg(s.days)
              )}
            >
              <CardContent className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-gray-900 leading-tight">{s.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {new Date(s.examDate!).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "long",
                      })}
                    </p>
                  </div>
                  <Badge variant={urgencyVariant(s.days)} className="shrink-0 text-xs">
                    {urgencyLabel(s.days)}
                  </Badge>
                </div>
                <Progress value={daysToProgress(s.days)} className="h-1.5" />
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="font-bold"
                    style={{ color: s.color }}
                  >
                    {s.days} días
                  </span>
                  <span className="text-gray-400">{s.hoursPerWeek}h/semana</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SUBJECTS, getDaysUntilExam } from "@/data/studyPlanData";

export interface NotionItem {
  id: string;
  title: string;
  date?: string;
  tags?: string[];
  completed: boolean;
}

interface DynamicPriority {
  subjectId: string;
  subjectName: string;
  score: number;
  pendingTasks: number;
  daysUntilExam: number | null;
  color: string;
}

interface Props {
  onDataLoaded?: (items: NotionItem[]) => void;
}

function normalizeItems(results: unknown[]): NotionItem[] {
  return results.map((page: unknown) => {
    const p = page as Record<string, unknown>;
    const props = (p.properties ?? {}) as Record<string, unknown>;
    // Extract title from first title-type property
    let title = "Sin título";
    for (const val of Object.values(props)) {
      const v = val as Record<string, unknown>;
      if (v.type === "title" && Array.isArray(v.title) && v.title.length > 0) {
        const t = (v.title[0] as Record<string, unknown>);
        title = (t.plain_text as string) || title;
        break;
      }
    }
    // Extract date from any date-type property
    let date: string | undefined;
    for (const [key, val] of Object.entries(props)) {
      const v = val as Record<string, unknown>;
      const lowerKey = key.toLowerCase();
      if (
        v.type === "date" &&
        v.date &&
        (lowerKey.includes("fecha") ||
          lowerKey.includes("date") ||
          lowerKey.includes("due") ||
          lowerKey.includes("deadline") ||
          lowerKey.includes("exam"))
      ) {
        date = ((v.date as Record<string, unknown>).start as string) || undefined;
        break;
      }
    }
    // Extract tags from multi_select or select
    const tags: string[] = [];
    for (const val of Object.values(props)) {
      const v = val as Record<string, unknown>;
      if (v.type === "multi_select" && Array.isArray(v.multi_select)) {
        tags.push(...(v.multi_select as Array<{ name: string }>).map((o) => o.name));
      } else if (v.type === "select" && v.select) {
        tags.push(((v.select as Record<string, unknown>).name as string) || "");
      }
    }
    // Extract completed from checkbox
    let completed = false;
    for (const val of Object.values(props)) {
      const v = val as Record<string, unknown>;
      if (v.type === "checkbox") {
        completed = (v.checkbox as boolean) ?? false;
        break;
      }
    }
    return { id: p.id as string, title, date, tags: tags.filter(Boolean), completed };
  });
}

function calcPriorities(items: NotionItem[]): DynamicPriority[] {
  const pendingBySubject: Record<string, number> = {};
  for (const item of items) {
    if (item.completed) continue;
    for (const subject of SUBJECTS) {
      const titleLower = item.title.toLowerCase();
      const tagMatch = item.tags?.some((t) =>
        t.toLowerCase().includes(subject.nameShort.toLowerCase()) ||
        t.toLowerCase().includes(subject.id)
      );
      const titleMatch = subject.notionKeywords?.some((kw) =>
        titleLower.includes(kw.toLowerCase())
      ) || titleLower.includes(subject.id);
      if (tagMatch || titleMatch) {
        pendingBySubject[subject.id] = (pendingBySubject[subject.id] || 0) + 1;
      }
    }
  }

  const weights = {
    "hard-quantitative": 3,
    "medium-theory": 2,
    "light-elective": 1,
  };

  return SUBJECTS.map((s) => {
    const days = s.examDate ? getDaysUntilExam(s.examDate) : null;
    const pending = pendingBySubject[s.id] || 0;
    const diffWeight = weights[s.difficulty] * 100;
    const urgency = days !== null && days > 0 ? diffWeight / days : days === 0 ? 999 : 0;
    const taskBoost = pending * 5;
    return {
      subjectId: s.id,
      subjectName: s.name,
      score: Math.round(urgency + taskBoost),
      pendingTasks: pending,
      daysUntilExam: days,
      color: s.color,
    };
  }).sort((a, b) => b.score - a.score);
}

export default function NotionIntegration({ onDataLoaded }: Props) {
  const [token, setToken] = useState(() => localStorage.getItem("notion_token") || "");
  const [dbId, setDbId] = useState(() => localStorage.getItem("notion_db_id") || "");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [items, setItems] = useState<NotionItem[]>([]);
  const [priorities, setPriorities] = useState<DynamicPriority[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    if (token) localStorage.setItem("notion_token", token);
  }, [token]);
  useEffect(() => {
    if (dbId) localStorage.setItem("notion_db_id", dbId);
  }, [dbId]);

  async function handleConnect() {
    if (!token.trim() || !dbId.trim()) {
      setErrorMsg("Introduce el token y el ID de la base de datos.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await axios.post("/api/notion/query", { token: token.trim(), databaseId: dbId.trim() });
      const fetched: NotionItem[] = res.data.items || normalizeItems(res.data.results || []);
      setItems(fetched);
      setPriorities(calcPriorities(fetched));
      setLastUpdated(new Date().toLocaleTimeString("es-ES"));
      setStatus("success");
      onDataLoaded?.(fetched);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { error?: string } } };
      setErrorMsg(e?.response?.data?.error || "Error al conectar con Notion. Verifica el token y el ID.");
      setStatus("error");
    }
  }

  return (
    <div className="space-y-6">
      {/* Connection form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Conectar con Notion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
            <strong>Privacidad:</strong> Tu token se envía únicamente al servidor local de esta app para hacer
            proxy con Notion. No se almacena en ningún servidor externo.
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Token de integración Notion
              </label>
              <Input
                type="password"
                placeholder="secret_xxxxxxxxxxxx"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="font-mono text-sm"
              />
              <p className="text-xs text-gray-400 mt-1">
                Crear en{" "}
                <span className="font-mono">notion.so/my-integrations</span> → Nueva integración
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                ID de la base de datos
              </label>
              <Input
                type="text"
                placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                value={dbId}
                onChange={(e) => setDbId(e.target.value)}
                className="font-mono text-sm"
              />
              <p className="text-xs text-gray-400 mt-1">
                Está en la URL de Notion:{" "}
                <span className="font-mono">notion.so/workspace/[ESTE-ID]?v=...</span>
              </p>
            </div>
            <Button
              onClick={handleConnect}
              disabled={status === "loading"}
              className="w-full"
            >
              {status === "loading" ? "Conectando…" : "Conectar y actualizar prioridades"}
            </Button>
            {status === "error" && (
              <p className="text-sm text-red-600 bg-red-50 rounded p-2">{errorMsg}</p>
            )}
            {status === "success" && lastUpdated && (
              <p className="text-sm text-green-700 bg-green-50 rounded p-2">
                ✓ Conectado · {items.length} entradas importadas · Actualizado {lastUpdated}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Dynamic priorities */}
      {priorities.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Prioridades dinámicas (Notion)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-gray-500 mb-4">
              Ordenadas por urgencia = (dificultad × 100 / días hasta examen) + tareas pendientes.
              Mayor número = estudiar antes.
            </p>
            <div className="space-y-2">
              {priorities.map((p, i) => (
                <div key={p.subjectId} className="flex items-center gap-3 text-sm">
                  <span className="w-5 text-center font-bold text-gray-400 text-xs">#{i + 1}</span>
                  <span
                    className="inline-block h-3 w-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="flex-1 font-medium text-gray-800 truncate">{p.subjectName}</span>
                  <span className="text-xs text-gray-400">
                    {p.daysUntilExam !== null ? `${p.daysUntilExam}d` : "sin examen"}
                  </span>
                  {p.pendingTasks > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      {p.pendingTasks} tareas
                    </Badge>
                  )}
                  <span className="font-bold text-xs" style={{ color: p.color }}>
                    {p.score}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notion setup guide */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-base">Cómo configurar la base de datos en Notion</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-gray-700 space-y-2">
          <ol className="list-decimal list-inside space-y-1.5">
            <li>
              Ir a <span className="font-mono text-xs">notion.so/my-integrations</span> → &ldquo;Crear nueva integración&rdquo; → Copiar el token
            </li>
            <li>
              Crear una base de datos con propiedades: <strong>Nombre</strong> (Título),{" "}
              <strong>Fecha</strong> (Date), <strong>Tipo</strong> (Select: Examen/Tarea/Clase),{" "}
              <strong>Asignatura</strong> (Select)
            </li>
            <li>
              Abrir la BD → &ldquo;...&rdquo; → Conexiones → seleccionar tu integración
            </li>
            <li>Añadir exámenes, tareas y parciales como filas</li>
            <li>Pegar el token y el ID aquí arriba y pulsar &ldquo;Conectar&rdquo;</li>
          </ol>
          <p className="text-xs text-gray-400 mt-3">
            Cada vez que añadas una tarea o examen en Notion, vuelve a pulsar &ldquo;Conectar&rdquo; para actualizar las prioridades.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

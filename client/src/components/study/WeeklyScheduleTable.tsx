import { WEEKLY_ROTATION, DAILY_STRUCTURE } from "@/data/studyPlanData";
import { cn } from "@/lib/utils";

const blockColors: Record<string, string> = {
  "deep-work": "bg-orange-100 text-orange-800 border-orange-200",
  practice: "bg-blue-100 text-blue-800 border-blue-200",
  review: "bg-purple-100 text-purple-800 border-purple-200",
  class: "bg-green-100 text-green-800 border-green-200",
  prayer: "bg-emerald-50 text-emerald-700 border-emerald-200",
  sport: "bg-yellow-100 text-yellow-800 border-yellow-200",
  rest: "bg-gray-100 text-gray-600 border-gray-200",
  meal: "bg-amber-50 text-amber-700 border-amber-200",
  study: "bg-orange-50 text-orange-700 border-orange-100",
};

export function DailyStructureTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="py-2 px-3 text-left font-semibold text-gray-700 w-32">Hora</th>
            <th className="py-2 px-3 text-left font-semibold text-gray-700">Actividad</th>
            <th className="py-2 px-3 text-left font-semibold text-gray-700 w-24">Tipo</th>
          </tr>
        </thead>
        <tbody>
          {DAILY_STRUCTURE.map((block, i) => (
            <tr
              key={i}
              className={cn(
                "border-b border-gray-100",
                block.type === "prayer" && "bg-emerald-50/50",
                block.type === "sport" && "bg-yellow-50/50",
                block.type === "rest" && "bg-gray-50/50"
              )}
            >
              <td className="py-2 px-3 font-mono text-xs text-gray-500 whitespace-nowrap">
                {block.time}
              </td>
              <td className="py-2 px-3 text-gray-800">{block.label}</td>
              <td className="py-2 px-3">
                <span
                  className={cn(
                    "inline-block rounded px-2 py-0.5 text-xs font-medium border",
                    blockColors[(block as { blockType?: string }).blockType ?? block.type] ??
                      blockColors[block.type]
                  )}
                >
                  {block.type === "prayer"
                    ? "oración"
                    : block.type === "sport"
                      ? "deporte"
                      : block.type === "class"
                        ? "clase"
                        : block.type === "meal"
                          ? "comida"
                          : block.type === "rest"
                            ? "descanso"
                            : (block as { blockType?: string }).blockType === "deep-work"
                              ? "trabajo profundo"
                              : (block as { blockType?: string }).blockType === "practice"
                                ? "práctica"
                                : "repaso"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function WeeklyScheduleTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse min-w-[640px]">
        <thead>
          <tr className="border-b-2 border-gray-200 bg-gray-50">
            <th className="py-2 px-3 text-left font-semibold text-gray-700 w-20">Día</th>
            <th className="py-2 px-3 text-left font-semibold text-orange-700">
              Bloque A — 07:30–09:00
              <br />
              <span className="font-normal text-gray-400">Trabajo profundo</span>
            </th>
            <th className="py-2 px-3 text-left font-semibold text-blue-700">
              Bloque B — 15:00–17:00
              <br />
              <span className="font-normal text-gray-400">Trabajo profundo</span>
            </th>
            <th className="py-2 px-3 text-left font-semibold text-indigo-700">
              Bloque C — 18:10–20:00
              <br />
              <span className="font-normal text-gray-400">Práctica / ejercicios</span>
            </th>
            <th className="py-2 px-3 text-left font-semibold text-purple-700">
              Bloque D — 22:30–23:30
              <br />
              <span className="font-normal text-gray-400">Repaso ligero</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {WEEKLY_ROTATION.map((row, i) => (
            <tr
              key={i}
              className={cn(
                "border-b border-gray-100",
                row.day === "Domingo" && "bg-gray-50 italic text-gray-400"
              )}
            >
              <td className="py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">
                {row.day}
              </td>
              <td className="py-3 px-3 text-gray-700">
                <span className="inline-block bg-orange-50 border border-orange-100 rounded px-2 py-1 text-xs">
                  {row.blockA}
                </span>
              </td>
              <td className="py-3 px-3 text-gray-700">
                <span className="inline-block bg-blue-50 border border-blue-100 rounded px-2 py-1 text-xs">
                  {row.blockB}
                </span>
              </td>
              <td className="py-3 px-3 text-gray-700">
                <span className="inline-block bg-indigo-50 border border-indigo-100 rounded px-2 py-1 text-xs">
                  {row.blockC}
                </span>
              </td>
              <td className="py-3 px-3 text-gray-700">
                <span className="inline-block bg-purple-50 border border-purple-100 rounded px-2 py-1 text-xs">
                  {row.blockD}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-gray-400">
        * Bloque A solo en días con clases a las 09:00 o más tarde. Los días con clase a las 08:30
        (Jueves/Viernes), el Bloque A se cancela y se compensa en Bloque B.
      </p>
    </div>
  );
}

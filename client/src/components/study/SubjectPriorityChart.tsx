import { SUBJECTS, getDaysUntilExam } from "@/data/studyPlanData";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const difficultyLabel: Record<string, string> = {
  "hard-quantitative": "Cuantitativa difícil",
  "medium-theory": "Teoría media",
  "light-elective": "Optativa ligera",
};

export default function SubjectPriorityChart() {
  const data = SUBJECTS.map((s) => ({
    name: s.nameShort,
    hours: s.hoursPerWeek,
    color: s.color,
    difficulty: difficultyLabel[s.difficulty],
    examDate: s.examDate,
    daysUntil: s.examDate ? getDaysUntilExam(s.examDate) : null,
  })).sort((a, b) => b.hours - a.hours);

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
          barSize={32}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#374151" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
            label={{
              value: "h/semana",
              angle: -90,
              position: "insideLeft",
              offset: 10,
              style: { fontSize: 11, fill: "#9ca3af" },
            }}
            domain={[0, 6]}
          />
          <Tooltip
            formatter={(value, _name, props) => [
              `${value}h / semana`,
              props.payload.difficulty,
            ]}
            labelFormatter={(label) => `${label}`}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              fontSize: 12,
            }}
          />
          <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
            <LabelList
              dataKey="hours"
              position="top"
              formatter={(v: number) => `${v}h`}
              style={{ fontSize: 11, fontWeight: 600, fill: "#374151" }}
            />
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
        {data.map((s) => (
          <div key={s.name} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 flex-shrink-0 rounded-sm"
              style={{ backgroundColor: s.color }}
            />
            <span className="text-gray-700">{s.name}</span>
            {s.daysUntil !== null && (
              <span className="text-gray-400">({s.daysUntil}d)</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

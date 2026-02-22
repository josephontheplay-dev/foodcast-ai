import { motion } from "framer-motion";

interface CompetitorCardProps {
  name: string;
  country: string;
  approach: string;
  weakness: string;
  color: string;
}

export default function CompetitorCard({
  name,
  country,
  approach,
  weakness,
  color,
}: CompetitorCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(27,67,50,0.12)" }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-lg border border-border p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <h4 className="font-serif text-lg text-forest">{name}</h4>
        <span
          className="text-xs font-medium px-2 py-1 rounded-full"
          style={{ backgroundColor: color + "20", color }}
        >
          {country}
        </span>
      </div>
      <p className="text-sm text-foreground/70 leading-relaxed">{approach}</p>
      <div className="mt-auto pt-3 border-t border-border">
        <p className="text-xs text-burnt font-medium">Debilidad: {weakness}</p>
      </div>
    </motion.div>
  );
}

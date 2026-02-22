/*
 * FoodCast AI — Data Observatory Design
 * Design: Swiss editorial, DM Serif Display + Space Grotesk
 * Palette: forest green (#1B4332), burnt orange (#E76F51), cream (#FAFAF5)
 */

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  TrendingUp,
  ShieldCheck,
  Utensils,
  Leaf,
  ArrowRight,
  ChevronDown,
  Database,
  Cloud,
  Cpu,
  FileText,
  Target,
  Users,
  DollarSign,
  Award,
  BookOpen,
  Building2,
  Microscope,
  Scale,
  Lightbulb,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import SectionReveal from "@/components/SectionReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import CompetitorCard from "@/components/CompetitorCard";

// ─── DATA ───────────────────────────────────────────────────────────────────

const demandPredictionData = [
  { day: "Lun", prediccion: 120, real: 115, sinIA: 145 },
  { day: "Mar", prediccion: 95, real: 98, sinIA: 130 },
  { day: "Mié", prediccion: 110, real: 108, sinIA: 140 },
  { day: "Jue", prediccion: 130, real: 125, sinIA: 155 },
  { day: "Vie", prediccion: 180, real: 175, sinIA: 210 },
  { day: "Sáb", prediccion: 220, real: 215, sinIA: 260 },
  { day: "Dom", prediccion: 160, real: 155, sinIA: 195 },
];

const wasteReductionData = [
  { mes: "Ene", sinIA: 32, conIA: 28 },
  { mes: "Feb", sinIA: 30, conIA: 22 },
  { mes: "Mar", sinIA: 35, conIA: 18 },
  { mes: "Abr", sinIA: 28, conIA: 14 },
  { mes: "May", sinIA: 33, conIA: 12 },
  { mes: "Jun", sinIA: 31, conIA: 10 },
];

const ingredientCategoryData = [
  { name: "Verduras", value: 35, color: "#1B4332" },
  { name: "Proteínas", value: 25, color: "#E76F51" },
  { name: "Lácteos", value: 15, color: "#2D6A4F" },
  { name: "Cereales", value: 12, color: "#D4A373" },
  { name: "Otros", value: 13, color: "#8B9E93" },
];

const revenueProjection = [
  { year: "Año 1", arr: 18588, clientes: 27 },
  { year: "Año 2", arr: 158508, clientes: 200 },
  { year: "Año 3", arr: 513348, clientes: 735 },
];

const viabilityRadar = [
  { subject: "Técnica", A: 9, fullMark: 10 },
  { subject: "Comercial", A: 8, fullMark: 10 },
  { subject: "Financiera", A: 7.5, fullMark: 10 },
  { subject: "Equipo", A: 7, fullMark: 10 },
  { subject: "Innovación", A: 9, fullMark: 10 },
  { subject: "Escalabilidad", A: 8.5, fullMark: 10 },
];

const competitors = [
  {
    name: "Controliza",
    country: "España",
    approach: "IA predictiva para hostelería con 95%+ precisión. Integración con POS.",
    weakness: "Enfocado en grandes grupos, coste elevado para PYMES.",
    color: "#1B4332",
  },
  {
    name: "Winnow",
    country: "UK",
    approach: "Cámaras + IA para medir desperdicio en cocinas profesionales.",
    weakness: "Requiere hardware costoso. Mide después del desperdicio, no lo previene.",
    color: "#E76F51",
  },
  {
    name: "ClearCOGS",
    country: "EEUU",
    approach: "ML para predicción de demanda en restaurantes, integrado con Toast.",
    weakness: "No opera en España, sin integración con TPVs europeos.",
    color: "#2D6A4F",
  },
  {
    name: "Too Good To Go",
    country: "Dinamarca",
    approach: "Marketplace para vender excedentes alimentarios a precio reducido.",
    weakness: "No previene el desperdicio, es una solución paliativa.",
    color: "#D4A373",
  },
  {
    name: "Gamb00za",
    country: "España",
    approach: "IA para control de raciones y reducción de desperdicio en cocina.",
    weakness: "Control de raciones, no predicción upstream de demanda.",
    color: "#8B9E93",
  },
  {
    name: "Orbisk",
    country: "Países Bajos",
    approach: "Visión por computador para medir y categorizar desperdicio alimentario.",
    weakness: "Dependencia de hardware, alto coste de implementación.",
    color: "#1B4332",
  },
];

const HERO_IMG = "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375427613/EJKkyDAWxRfLJMwk.png?Expires=1803336870&Signature=PJpnZ9wd037ZF9Sw42ZVdDe78STtItAcnO0ljSnNu2fLPxoGNQqsmEyc6crZoLvFfBwgEoKiTc7mekC9bsbN~33JbZ4w5Hk7PP2L~OOy2cI3Ibg-OfWgGYSfFOK2qmWI868SPiYfciv5cqYRaAuo2d2gwNYv~tfBfbuNY~-NGvJZhVI251meYS1k~xtWTVWuyuEA8QzM7RTuRYY2f-~c8byorBpK1oDH15wNhwcIop6ZBkDK7Yb8I38kX5dQi8d1Rl0Q-NZnXC1Ep8Q6H1ewr6PZ2iZqrG~2OjcgJhKenbpu7~66eDxOY69cIidjp7HX4f-QWVRDvR6-5Mo0Zyp8~A__&Key-Pair-Id=K2HSFNDJXOU9YS";

const DASHBOARD_IMG = "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375427613/xZXzFgLKtgrPbppk.png?Expires=1803336870&Signature=ninIcc6S-9rM-U2ZZXCG89XyCNDFCjDRKoJTiYZFfISMTprdb51UI65Ot8hm7qdvBRJ0iCGWik0UtkWeX48cIx5s5GK0EmOyoalVnWzGtlTEdW3MZEEr650PYnAKNzS4KRaxBkVtvoLxo~TyHi1jrXhoHbXgAw1M2QmL-97T3yFRxdLNMd0TuRFcz~ANmPm9yBwD-Qh0hrYOC7thpGRWLqtf8b3tj2rlMF1z6SurJMsCBN06ACm1tasMIRSUuqG1Y~fVLXZQQQ0kBAHdnP9BKZrYGa4p1xq-EbYHhGfY3cmG3QpzL1Mtpq2PdVDPhnamM3qfyFs6OmoFd1aQAFthNg__&Key-Pair-Id=K2HSFNDJXOU9YS";

const IMPACT_IMG = "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375427613/ueIxhnNlbEbXpFkY.png?Expires=1803336870&Signature=jmFAtFshu08bcPw56i75RRQRex86l6Xe05WRi-O001XLSBcAMGNynhrrlLse2REybwRpH7WRJiowYZc7Z2q6jDKchVztc9SPdxZQmWIruv5HieoecgJ0d2u63Qim~YVTWKh8yfajBVW2L0iGEamhoCZzLAOlBJKpN3WMa~KmXX1yPC0tFD6FiGXiFW18DOAo~8tZsVCOi7Zc4o84wCo52mgVjXrJKYfAgk13zUQzZqE~qru96~8Aiim8kX-fGbRuM2s53ghDP4gj0TptFZ3rf0xv-hWl~nwWIO8vUGIa0CIdrLVV0mXj1zRhjCIauQpCzRJAApWctLJLFEYP1PLS0w__&Key-Pair-Id=K2HSFNDJXOU9YS";

const TEAM_IMG = "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663375427613/nqHiNCgAJHaqeHZL.png?Expires=1803336870&Signature=WZgB5pmCZ3K4Q3fAcVw8hJFJllvInuPgzU0iC36RwVDdHi2ykwnDoo6zz5ZzUVp-KRTPZ6hYgiENj3JDjPTLcPfjWbXOA9hFzGI~iKMUtKyg93fbJNrkLo-ulklinMltGuSjt9D19B4SlrroA3tBNF2WBi0Da-2~StQBdzrHHI6P2U66pV4J7bZ2JnWL51vcz032SHxlrsods96NSVBYbxszVPJqw8ud9stnRgfTeGPN3-6nE4ynlscI5lsLoXHCnDjItURKETptjl2khJzpGdcvo0xnKi1eB3jdpLQo549XPVSJk~z~Cq8Mpf0zdrZNMH1p2-x1p5KkeXEoq7LUrg__&Key-Pair-Id=K2HSFNDJXOU9YS";

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function Home() {
  const [activePricing, setActivePricing] = useState<string>("pro");

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[90vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="FoodCast AI hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-[#0a0a0f]/40 to-transparent" />
        </div>
        <div className="relative container pb-16 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-burnt-light text-sm font-semibold tracking-widest uppercase mb-4">
              Predicción Inteligente de Demanda
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Reduce el desperdicio alimentario con Inteligencia Artificial
            </h1>
            <p className="text-lg text-white/80 max-w-xl mb-8 leading-relaxed">
              FoodCast AI predice la demanda de tu restaurante para que compres solo lo que necesitas. Sin hardware. Sin complicaciones. Solo datos inteligentes.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#solucion"
                className="inline-flex items-center gap-2 bg-burnt text-white px-6 py-3 rounded-md font-medium hover:bg-burnt-light transition-colors"
              >
                Descubrir la solución <ArrowRight size={18} />
              </a>
              <a
                href="#problema"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-md font-medium hover:bg-white/10 transition-colors"
              >
                Ver el problema <ChevronDown size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CIFRAS CLAVE ═══ */}
      <section className="py-16 bg-forest">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { end: 1.3, suffix: "B t", label: "Toneladas de comida desperdiciadas al año en el mundo", decimals: 1 },
              { end: 500000, prefix: "", suffix: " €", label: "Sanción máxima Ley 1/2025 de desperdicio alimentario", decimals: 0 },
              { end: 30, suffix: "%", label: "Del coste de un restaurante es alimentación", decimals: 0 },
              { end: 52, suffix: "%", label: "Reducción de desperdicio posible con modelos predictivos", decimals: 0 },
            ].map((stat, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white mb-2">
                    <AnimatedCounter
                      end={stat.end}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="text-sm text-white/70 leading-snug">{stat.label}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EL PROBLEMA ═══ */}
      <section id="problema" className="py-20 lg:py-28">
        <div className="container">
          <SectionReveal>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-burnt text-sm font-semibold tracking-widest uppercase">El problema</span>
                <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                  Un tercio de la comida producida se desperdicia
                </h2>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  La industria de la restauración opera con márgenes del 3-5%. El coste de los alimentos representa aproximadamente el 30% de los ingresos, y hasta un 10% de los alimentos comprados se desperdician antes de llegar al cliente. Esto significa que una reducción del desperdicio tiene un impacto directo y significativo en la rentabilidad.
                </p>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  Además, la <strong className="text-forest">Ley 1/2025 de prevención del desperdicio alimentario</strong> en España obliga a los restaurantes a implementar planes de prevención, cuantificar el desperdicio y generar informes. Las sanciones pueden alcanzar los 500.000 €.
                </p>
                <div className="flex gap-4 mt-8">
                  <div className="flex items-center gap-2 text-sm text-forest">
                    <Scale size={16} /> <span>Obligación legal</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-burnt">
                    <TrendingUp size={16} /> <span>Impacto económico</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-forest-light">
                    <Leaf size={16} /> <span>Impacto ambiental</span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img
                  src={IMPACT_IMG}
                  alt="Impacto del desperdicio alimentario"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ LA SOLUCIÓN ═══ */}
      <section id="solucion" className="py-20 lg:py-28 bg-cream-dark">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">La solución</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                Predice. Optimiza. Ahorra.
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                FoodCast AI se conecta a tu TPV (Revo XEF, Square, etc.) y analiza tu histórico de ventas junto con datos externos para predecir con precisión cuánto vas a vender cada día.
              </p>
            </div>
          </SectionReveal>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Brain size={28} />,
                title: "Predicción con IA",
                desc: "Modelos de Machine Learning (SARIMA, LSTM) que aprenden de tus datos de ventas, clima, eventos locales y estacionalidad para predecir la demanda por plato e ingrediente.",
              },
              {
                icon: <BarChart3 size={28} />,
                title: "Compras Optimizadas",
                desc: "Genera listas de compra inteligentes basadas en la predicción, tu stock actual y los plazos de entrega de tus proveedores. Compra solo lo necesario.",
              },
              {
                icon: <ShieldCheck size={28} />,
                title: "Cumplimiento Ley 1/2025",
                desc: "Genera automáticamente los informes de cuantificación y el plan de prevención de desperdicio que exige la nueva legislación española.",
              },
            ].map((feature, i) => (
              <SectionReveal key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-lg p-8 border border-border shadow-sm"
                >
                  <div className="w-12 h-12 rounded-md bg-forest/10 flex items-center justify-center text-forest mb-5">
                    {feature.icon}
                  </div>
                  <h3 className="font-serif text-xl text-forest mb-3">{feature.title}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">{feature.desc}</p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <div className="rounded-xl overflow-hidden shadow-2xl border border-border">
              <img
                src={DASHBOARD_IMG}
                alt="Dashboard de FoodCast AI"
                className="w-full h-auto"
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ GRÁFICOS INTERACTIVOS ═══ */}
      <section id="tecnologia" className="py-20 lg:py-28">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Tecnología y datos</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                La IA que trabaja para tu restaurante
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                Explora los datos interactivos que demuestran la eficacia de la predicción de demanda con Machine Learning.
              </p>
            </div>
          </SectionReveal>

          <Tabs defaultValue="prediccion" className="w-full">
            <TabsList className="w-full max-w-2xl mx-auto grid grid-cols-3 mb-8 bg-cream-dark">
              <TabsTrigger value="prediccion" className="text-sm">Predicción vs Real</TabsTrigger>
              <TabsTrigger value="desperdicio" className="text-sm">Reducción Desperdicio</TabsTrigger>
              <TabsTrigger value="ingredientes" className="text-sm">Ingredientes</TabsTrigger>
            </TabsList>

            <TabsContent value="prediccion">
              <SectionReveal>
                <div className="bg-white rounded-lg border border-border p-6 lg:p-8">
                  <h3 className="font-serif text-xl text-forest mb-2">Demanda Semanal: Predicción vs Realidad</h3>
                  <p className="text-sm text-foreground/60 mb-6">Comparativa de comensales predichos por la IA frente a los reales, y cuánto se compraría sin IA.</p>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={demandPredictionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e0" />
                      <XAxis dataKey="day" stroke="#8B9E93" fontSize={13} />
                      <YAxis stroke="#8B9E93" fontSize={13} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e5e5e0",
                          borderRadius: "8px",
                          fontSize: "13px",
                        }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="sinIA"
                        name="Compra sin IA"
                        stroke="#D4A373"
                        fill="#D4A373"
                        fillOpacity={0.15}
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                      <Area
                        type="monotone"
                        dataKey="prediccion"
                        name="Predicción IA"
                        stroke="#1B4332"
                        fill="#1B4332"
                        fillOpacity={0.2}
                        strokeWidth={2.5}
                      />
                      <Area
                        type="monotone"
                        dataKey="real"
                        name="Demanda real"
                        stroke="#E76F51"
                        fill="#E76F51"
                        fillOpacity={0.15}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </SectionReveal>
            </TabsContent>

            <TabsContent value="desperdicio">
              <SectionReveal>
                <div className="bg-white rounded-lg border border-border p-6 lg:p-8">
                  <h3 className="font-serif text-xl text-forest mb-2">Evolución del Desperdicio (kg/semana)</h3>
                  <p className="text-sm text-foreground/60 mb-6">Reducción progresiva del desperdicio tras la implementación de FoodCast AI.</p>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={wasteReductionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e0" />
                      <XAxis dataKey="mes" stroke="#8B9E93" fontSize={13} />
                      <YAxis stroke="#8B9E93" fontSize={13} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e5e5e0",
                          borderRadius: "8px",
                          fontSize: "13px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="sinIA" name="Sin FoodCast AI" fill="#D4A373" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="conIA" name="Con FoodCast AI" fill="#1B4332" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </SectionReveal>
            </TabsContent>

            <TabsContent value="ingredientes">
              <SectionReveal>
                <div className="bg-white rounded-lg border border-border p-6 lg:p-8">
                  <h3 className="font-serif text-xl text-forest mb-2">Distribución del Gasto por Categoría</h3>
                  <p className="text-sm text-foreground/60 mb-6">Desglose del gasto en ingredientes por categoría, optimizable con predicción.</p>
                  <div className="flex flex-col lg:flex-row items-center gap-8">
                    <ResponsiveContainer width="100%" height={350}>
                      <PieChart>
                        <Pie
                          data={ingredientCategoryData}
                          cx="50%"
                          cy="50%"
                          outerRadius={130}
                          innerRadius={60}
                          dataKey="value"
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          labelLine={true}
                        >
                          {ingredientCategoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </SectionReveal>
            </TabsContent>
          </Tabs>

          {/* Tech Stack */}
          <SectionReveal>
            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <Cpu size={24} />, title: "ML / SARIMA + LSTM", desc: "Modelos de series temporales y redes neuronales para predicción precisa." },
                { icon: <Database size={24} />, title: "PostgreSQL", desc: "Base de datos relacional robusta para almacenar ventas y predicciones." },
                { icon: <Cloud size={24} />, title: "AWS / GCP", desc: "Infraestructura cloud escalable con pago por uso." },
                { icon: <FileText size={24} />, title: "API REST", desc: "Integración con TPVs (Revo XEF, Square) y datos externos (AEMET)." },
              ].map((tech, i) => (
                <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-lg border border-border">
                  <div className="text-forest mt-1">{tech.icon}</div>
                  <div>
                    <h4 className="font-serif text-base text-forest mb-1">{tech.title}</h4>
                    <p className="text-xs text-foreground/60 leading-relaxed">{tech.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ MERCADO Y COMPETENCIA ═══ */}
      <section id="mercado" className="py-20 lg:py-28 bg-cream-dark">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Análisis de mercado</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                Un mercado en crecimiento con espacio para innovar
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                El mercado global de software de predicción de demanda para restaurantes se proyecta en 4.360 M$ para 2033, con un CAGR del 12,6%. La Ley 1/2025 en España crea un catalizador de mercado sin precedentes.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal>
            <h3 className="font-serif text-2xl text-forest mb-8 text-center">Mapa de Competidores</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {competitors.map((c, i) => (
                <CompetitorCard key={i} {...c} />
              ))}
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="mt-16 bg-white rounded-lg border border-border p-8">
              <h3 className="font-serif text-xl text-forest mb-6 text-center">Diferenciación de FoodCast AI</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-forest font-semibold">Criterio</th>
                      <th className="text-center py-3 px-4 text-forest font-semibold">FoodCast AI</th>
                      <th className="text-center py-3 px-4 text-foreground/50">Controliza</th>
                      <th className="text-center py-3 px-4 text-foreground/50">Winnow</th>
                      <th className="text-center py-3 px-4 text-foreground/50">Too Good To Go</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Predicción upstream", "✓", "✓", "✗", "✗"],
                      ["Sin hardware", "✓", "✓", "✗", "✓"],
                      ["Modelo freemium", "✓", "✗", "✗", "✓"],
                      ["Cumplimiento Ley 1/2025", "✓", "~", "✗", "✗"],
                      ["Foco en PYMES", "✓", "✗", "✗", "✓"],
                      ["Integración Revo XEF", "✓", "✓", "✗", "✗"],
                    ].map(([criterio, ...vals], i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="py-3 px-4 text-foreground/80">{criterio}</td>
                        {vals.map((v, j) => (
                          <td
                            key={j}
                            className={`text-center py-3 px-4 ${
                              j === 0
                                ? v === "✓"
                                  ? "text-forest font-bold"
                                  : "text-burnt font-bold"
                                : v === "✓"
                                ? "text-forest/60"
                                : v === "✗"
                                ? "text-foreground/30"
                                : "text-foreground/40"
                            }`}
                          >
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ MODELO DE NEGOCIO ═══ */}
      <section id="modelo" className="py-20 lg:py-28">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Modelo de negocio</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                SaaS Freemium con alto potencial de conversión
              </h2>
            </div>
          </SectionReveal>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                id: "free",
                name: "Free",
                price: "0",
                desc: "Para empezar a entender tus datos",
                features: [
                  "Integración con 1 TPV",
                  "Dashboard de análisis de ventas",
                  "Datos históricos básicos",
                  "Soporte comunitario",
                ],
              },
              {
                id: "pro",
                name: "Pro",
                price: "49",
                desc: "Predicción y optimización de compras",
                features: [
                  "Todo lo de Free",
                  "Predicción de demanda por plato",
                  "Lista de compra optimizada",
                  "Datos externos (clima, eventos)",
                  "Soporte por email y chat",
                ],
                popular: true,
              },
              {
                id: "enterprise",
                name: "Enterprise",
                price: "149",
                desc: "Para grupos de restauración",
                features: [
                  "Todo lo de Pro",
                  "Cumplimiento Ley 1/2025",
                  "Gestión multi-local",
                  "API personalizada",
                  "Gestor de cuenta dedicado",
                ],
              },
            ].map((plan) => (
              <SectionReveal key={plan.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`rounded-lg p-8 border ${
                    plan.popular
                      ? "border-forest bg-forest text-white shadow-xl relative"
                      : "border-border bg-white"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-burnt text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Más popular
                    </span>
                  )}
                  <h3 className={`font-serif text-2xl ${plan.popular ? "text-white" : "text-forest"}`}>
                    {plan.name}
                  </h3>
                  <div className="mt-4 mb-2">
                    <span className={`text-4xl font-serif ${plan.popular ? "text-white" : "text-forest"}`}>
                      {plan.price}€
                    </span>
                    <span className={`text-sm ${plan.popular ? "text-white/70" : "text-foreground/50"}`}>
                      /mes por local
                    </span>
                  </div>
                  <p className={`text-sm mb-6 ${plan.popular ? "text-white/70" : "text-foreground/60"}`}>
                    {plan.desc}
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((f, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2 text-sm ${
                          plan.popular ? "text-white/90" : "text-foreground/70"
                        }`}
                      >
                        <span className={`mt-0.5 ${plan.popular ? "text-burnt-light" : "text-forest"}`}>
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          {/* Team */}
          <SectionReveal>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img src={TEAM_IMG} alt="Equipo FoodCast AI" className="w-full h-auto" />
              </div>
              <div>
                <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Equipo</span>
                <h3 className="font-serif text-2xl text-forest mt-3 mb-6">
                  Un equipo multidisciplinar
                </h3>
                <div className="space-y-6">
                  {[
                    { role: "CEO", desc: "Perfil ADE/Marketing. Estrategia, desarrollo de negocio y finanzas.", icon: <Target size={20} /> },
                    { role: "CTO", desc: "Ingeniería Informática + IA/ML. Arquitectura tecnológica y producto.", icon: <Cpu size={20} /> },
                    { role: "COO", desc: "Experiencia en sector HORECA. Operaciones y customer success.", icon: <Users size={20} /> },
                  ].map((member, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md bg-forest/10 flex items-center justify-center text-forest shrink-0">
                        {member.icon}
                      </div>
                      <div>
                        <h4 className="font-serif text-lg text-forest">{member.role}</h4>
                        <p className="text-sm text-foreground/60">{member.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ VIGILANCIA TECNOLÓGICA ═══ */}
      <section id="vigilancia" className="py-20 lg:py-28 bg-cream-dark">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Vigilancia tecnológica</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                Estado del arte y ecosistema de innovación
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                Análisis sistemático del entorno tecnológico, científico e institucional que sustenta FoodCast AI, siguiendo la metodología de vigilancia tecnológica de la norma UNE 166006.
              </p>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <SectionReveal>
              <div className="bg-white rounded-lg border border-border p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Microscope size={24} className="text-forest" />
                  <h3 className="font-serif text-xl text-forest">Centros de Investigación (País Vasco)</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { name: "AZTI", desc: "Centro de referencia en food-tech, 40 años, 290+ investigadores." },
                    { name: "Tecnalia", desc: "Mayor centro I+D aplicada de España. IA para alimentación." },
                    { name: "Vicomtech", desc: "IA y visión artificial aplicada al sector alimentario." },
                    { name: "BAIC", desc: "Centro de IA de Euskadi. Recursos para implantación." },
                    { name: "Basque Culinary Center", desc: "Gastronomía e innovación. Partner piloto natural." },
                  ].map((center, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-forest mt-2 shrink-0" />
                      <div>
                        <span className="font-semibold text-sm text-forest">{center.name}</span>
                        <p className="text-xs text-foreground/60">{center.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="bg-white rounded-lg border border-border p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen size={24} className="text-forest" />
                  <h3 className="font-serif text-xl text-forest">Publicaciones Científicas Clave</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { author: "Rodrigues et al. (2024)", title: "A solution to reduce food waste", journal: "J. Cleaner Production", finding: "Reducción 14-52% desperdicio con modelos predictivos." },
                    { author: "Kim et al. (2025)", title: "AI-based restaurant menu demand prediction", journal: "Food Sci. & Tech.", finding: "Modelo IA con datos de ventas + meteorología." },
                    { author: "Análisis de patentes IA", title: "Patent Analysis on AI in Food Industry", journal: "ResearchGate", finding: "Espacio en blanco en SaaS predictivo sin hardware." },
                  ].map((pub, i) => (
                    <div key={i} className="p-4 bg-cream rounded-md">
                      <p className="text-xs text-burnt font-semibold">{pub.author}</p>
                      <p className="text-sm text-forest font-serif mt-1">{pub.title}</p>
                      <p className="text-xs text-foreground/50 italic">{pub.journal}</p>
                      <p className="text-xs text-foreground/70 mt-2">{pub.finding}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal>
            <div className="bg-white rounded-lg border border-border p-8">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb size={24} className="text-burnt" />
                <h3 className="font-serif text-xl text-forest">Tecnologías Emergentes a Vigilar</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: "LSTM / GRU", desc: "Redes neuronales para patrones complejos de demanda.", maturity: "Alta" },
                  { name: "Computer Vision", desc: "Análisis visual del desperdicio real en plato.", maturity: "Media" },
                  { name: "NLP", desc: "Análisis de reseñas y tendencias sociales.", maturity: "Media" },
                  { name: "IA Explicable (XAI)", desc: "Explicar el 'porqué' de cada predicción.", maturity: "Emergente" },
                ].map((tech, i) => (
                  <div key={i} className="text-center p-4">
                    <div className="w-12 h-12 mx-auto rounded-full bg-forest/10 flex items-center justify-center text-forest mb-3">
                      <Brain size={20} />
                    </div>
                    <h4 className="font-serif text-base text-forest mb-1">{tech.name}</h4>
                    <p className="text-xs text-foreground/60 mb-2">{tech.desc}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      tech.maturity === "Alta" ? "bg-forest/10 text-forest" :
                      tech.maturity === "Media" ? "bg-burnt/10 text-burnt" :
                      "bg-foreground/10 text-foreground/60"
                    }`}>
                      Madurez: {tech.maturity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ VIABILIDAD Y FINANZAS ═══ */}
      <section id="finanzas" className="py-20 lg:py-28">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Viabilidad y finanzas</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                Un modelo de negocio sostenible y escalable
              </h2>
            </div>
          </SectionReveal>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <SectionReveal>
              <div className="bg-white rounded-lg border border-border p-6 lg:p-8">
                <h3 className="font-serif text-xl text-forest mb-6">Proyección de Ingresos (ARR)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueProjection}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e0" />
                    <XAxis dataKey="year" stroke="#8B9E93" fontSize={13} />
                    <YAxis stroke="#8B9E93" fontSize={13} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k€`} />
                    <Tooltip
                      formatter={(value: number) => [`${value.toLocaleString()} €`, "ARR"]}
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e5e0",
                        borderRadius: "8px",
                        fontSize: "13px",
                      }}
                    />
                    <Bar dataKey="arr" name="ARR" fill="#1B4332" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="bg-white rounded-lg border border-border p-6 lg:p-8">
                <h3 className="font-serif text-xl text-forest mb-6">Viabilidad Multidimensional</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={viabilityRadar}>
                    <PolarGrid stroke="#e5e5e0" />
                    <PolarAngleAxis dataKey="subject" stroke="#8B9E93" fontSize={12} />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="#e5e5e0" fontSize={10} />
                    <Radar
                      name="FoodCast AI"
                      dataKey="A"
                      stroke="#1B4332"
                      fill="#1B4332"
                      fillOpacity={0.25}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </SectionReveal>
          </div>

          {/* Financial Table */}
          <SectionReveal>
            <div className="bg-white rounded-lg border border-border p-8">
              <h3 className="font-serif text-xl text-forest mb-6">Costes de Puesta en Marcha</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-forest/20">
                      <th className="text-left py-3 px-4 text-forest font-semibold">Concepto</th>
                      <th className="text-right py-3 px-4 text-forest font-semibold">Coste</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Constitución sociedad y gastos legales", "3.000 €"],
                      ["Desarrollo del MVP", "40.000 €"],
                      ["Equipos y licencias", "5.000 €"],
                      ["Marketing y ventas inicial", "10.000 €"],
                      ["Gastos operativos (6 meses)", "12.000 €"],
                    ].map(([concepto, coste], i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="py-3 px-4 text-foreground/70">{concepto}</td>
                        <td className="py-3 px-4 text-right font-medium text-forest">{coste}</td>
                      </tr>
                    ))}
                    <tr className="bg-forest/5">
                      <td className="py-3 px-4 font-semibold text-forest">Total</td>
                      <td className="py-3 px-4 text-right font-bold text-forest text-lg">70.000 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-foreground/50 mt-4">
                * Se solicitará la subvención Ekintzaile de SPRI (30.000 €) para reducir la necesidad de capital externo.
              </p>
            </div>
          </SectionReveal>

          {/* Key Metrics */}
          <SectionReveal>
            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              {[
                { label: "LTV/CAC Ratio", value: "8x", desc: "Ratio saludable de valor del cliente vs coste de adquisición" },
                { label: "Punto de Equilibrio", value: "110", desc: "Clientes de pago necesarios para cubrir costes fijos" },
                { label: "Break-even", value: "Año 2", desc: "Momento estimado de alcanzar rentabilidad" },
              ].map((metric, i) => (
                <div key={i} className="bg-white rounded-lg border border-border p-6 text-center">
                  <p className="text-3xl font-serif text-forest mb-2">{metric.value}</p>
                  <p className="text-sm font-semibold text-foreground/80 mb-1">{metric.label}</p>
                  <p className="text-xs text-foreground/50">{metric.desc}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ ROADMAP ═══ */}
      <section className="py-20 lg:py-28 bg-forest">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt-light text-sm font-semibold tracking-widest uppercase">Hoja de ruta</span>
              <h2 className="text-3xl lg:text-4xl text-white mt-3 mb-6">
                Del concepto al mercado en 12 meses
              </h2>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                phase: "Mes 1-3",
                title: "MVP",
                items: ["Backend + API Revo XEF", "Modelo SARIMA básico", "Dashboard de análisis", "Datos de Kaggle para entrenamiento"],
              },
              {
                phase: "Mes 4-6",
                title: "Beta Privada",
                items: ["5-10 restaurantes piloto en Euskadi", "Modelo LSTM avanzado", "Módulo de compras", "Feedback e iteración"],
              },
              {
                phase: "Mes 7-9",
                title: "Lanzamiento",
                items: ["Plan Free + Pro disponibles", "Módulo Ley 1/2025", "Marketing de contenidos", "Partnerships BCC + asociaciones"],
              },
              {
                phase: "Mes 10-12",
                title: "Escalado",
                items: ["Plan Enterprise", "Integración Square/Lightspeed", "Expansión nacional", "Ronda de financiación seed"],
              },
            ].map((step, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                  <span className="text-burnt-light text-xs font-semibold tracking-widest uppercase">
                    {step.phase}
                  </span>
                  <h3 className="font-serif text-xl text-white mt-2 mb-4">{step.title}</h3>
                  <ul className="space-y-2">
                    {step.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-white/70">
                        <span className="text-burnt-light mt-0.5">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DATASETS ═══ */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-burnt text-sm font-semibold tracking-widest uppercase">Fuentes de datos</span>
              <h2 className="text-3xl lg:text-4xl text-forest mt-3 mb-6">
                Datasets y APIs para entrenar el modelo
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="bg-white rounded-lg border border-border p-8">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-forest/20">
                      <th className="text-left py-3 px-4 text-forest font-semibold">Fuente</th>
                      <th className="text-left py-3 px-4 text-forest font-semibold">Tipo</th>
                      <th className="text-left py-3 px-4 text-forest font-semibold">Descripción</th>
                      <th className="text-left py-3 px-4 text-forest font-semibold">Uso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Kaggle: Food Demand Forecasting", "Dataset", "Predicción demanda 10 semanas, center-meal", "Entrenamiento modelo base"],
                      ["Kaggle: Restaurant Sales Data", "Dataset", "Datos de ventas de restaurante real", "Validación de patrones"],
                      ["Kaggle: Global Food Wastage 2018-2024", "Dataset", "5.000 registros, 20 países, 7 años", "Contexto global"],
                      ["Revo XEF API", "API REST", "Datos de ventas, pedidos y catálogo", "Integración TPV principal"],
                      ["AEMET OpenData", "API REST", "Datos meteorológicos históricos y predicción", "Variable exógena clave"],
                      ["Google Trends API", "API REST", "Tendencias de búsqueda por región", "Detección de tendencias"],
                    ].map(([fuente, tipo, desc, uso], i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-forest">{fuente}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                            tipo === "Dataset" ? "bg-forest/10 text-forest" : "bg-burnt/10 text-burnt"
                          }`}>
                            {tipo}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-foreground/70">{desc}</td>
                        <td className="py-3 px-4 text-foreground/60">{uso}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-12 bg-forest text-white/70">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-sm bg-white/10 flex items-center justify-center">
                <span className="text-white font-serif text-lg font-bold">F</span>
              </div>
              <span className="font-serif text-xl text-white">FoodCast AI</span>
            </div>
            <p className="text-sm text-center">
              Proyecto académico — Creación de Empresas & Gestión de la Innovación — 2025/2026
            </p>
            <div className="flex items-center gap-4 text-xs">
              <span>Vigilancia Tecnológica</span>
              <span>·</span>
              <span>Plan de Negocio</span>
              <span>·</span>
              <span>Prototipo</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

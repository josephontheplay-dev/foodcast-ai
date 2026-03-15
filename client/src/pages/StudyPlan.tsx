import { useState, useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import StudyPlanDocument from "@/components/study/StudyPlanDocument";
import NotionIntegration, { type NotionItem } from "@/components/study/NotionIntegration";

export default function StudyPlan() {
  const [notionItems, setNotionItems] = useState<NotionItem[]>([]);
  const printRef = useRef<HTMLDivElement>(null);

  function handlePrint() {
    window.print();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Minimal nav for study plan page ── */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm print:hidden">
        <div className="container flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/home" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← FoodCast AI
            </a>
            <span className="text-muted-foreground/40">·</span>
            <h1 className="text-sm font-semibold text-foreground">Plan de Estudio ADE</h1>
          </div>
          <Button size="sm" onClick={handlePrint} className="gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect width="12" height="8" x="6" y="14" />
            </svg>
            Exportar PDF
          </Button>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="container py-8 print:py-0 print:px-0">
        <Tabs defaultValue="plan" className="space-y-6">
          <TabsList className="print:hidden">
            <TabsTrigger value="plan">Plan Completo</TabsTrigger>
            <TabsTrigger value="notion">Notion Sync</TabsTrigger>
          </TabsList>

          {/* Plan tab */}
          <TabsContent value="plan" className="mt-0" ref={printRef}>
            <StudyPlanDocument notionOverrides={notionItems} />
          </TabsContent>

          {/* Notion tab */}
          <TabsContent value="notion" className="mt-0 max-w-2xl print:hidden">
            <div className="mb-4">
              <h2 className="text-xl font-serif text-forest">Notion Sync</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Conecta tu base de datos de Notion para actualizar las prioridades de estudio dinámicamente.
                Cada vez que añadas un examen, tarea o parcial, las prioridades se recalculan automáticamente.
              </p>
            </div>
            <NotionIntegration onDataLoaded={setNotionItems} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

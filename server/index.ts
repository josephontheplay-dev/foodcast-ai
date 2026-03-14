import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));
  app.use(express.json());

  // Notion API proxy — avoids CORS from the browser
  app.post("/api/notion/query", async (req, res) => {
    const { token, databaseId } = req.body as { token?: string; databaseId?: string };
    if (!token || !databaseId) {
      res.status(400).json({ error: "Missing token or databaseId" });
      return;
    }
    try {
      const response = await fetch(
        `https://api.notion.com/v1/databases/${databaseId}/query`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Notion-Version": "2022-06-28",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ page_size: 100 }),
        }
      );
      const data = (await response.json()) as Record<string, unknown>;
      if (!response.ok) {
        res.status(response.status).json(data);
        return;
      }
      // Normalize results to NotionItem[]
      const results = (data.results as unknown[]) || [];
      const items = results.map((page) => {
        const p = page as Record<string, unknown>;
        const props = (p.properties ?? {}) as Record<string, unknown>;
        let title = "Sin título";
        for (const val of Object.values(props)) {
          const v = val as Record<string, unknown>;
          if (v.type === "title" && Array.isArray(v.title) && v.title.length > 0) {
            title = ((v.title[0] as Record<string, unknown>).plain_text as string) || title;
            break;
          }
        }
        let date: string | undefined;
        for (const [key, val] of Object.entries(props)) {
          const v = val as Record<string, unknown>;
          const k = key.toLowerCase();
          if (
            v.type === "date" &&
            v.date &&
            (k.includes("fecha") || k.includes("date") || k.includes("due") || k.includes("deadline") || k.includes("exam"))
          ) {
            date = ((v.date as Record<string, unknown>).start as string) || undefined;
            break;
          }
        }
        const tags: string[] = [];
        for (const val of Object.values(props)) {
          const v = val as Record<string, unknown>;
          if (v.type === "multi_select" && Array.isArray(v.multi_select)) {
            tags.push(...(v.multi_select as Array<{ name: string }>).map((o) => o.name));
          } else if (v.type === "select" && v.select) {
            const name = ((v.select as Record<string, unknown>).name as string) || "";
            if (name) tags.push(name);
          }
        }
        let completed = false;
        for (const val of Object.values(props)) {
          const v = val as Record<string, unknown>;
          if (v.type === "checkbox") {
            completed = (v.checkbox as boolean) ?? false;
            break;
          }
        }
        return { id: p.id as string, title, date, tags, completed };
      });
      res.json({ items });
    } catch {
      res.status(502).json({ error: "Failed to reach Notion API" });
    }
  });

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Mock Data & State ---
  let metrics = {
    totalRuntimeBefore: 45000, // seconds
    totalRuntimeAfter: 31000,
    carbonSavings: 28.5,
    costSavings: 15.2,
    pipelinesOptimized: 124,
  };

  let agentLogs = [
    { id: 1, timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), agent: "Pipeline Agent", action: "Enabled Docker layer caching for project 'frontend-app'", status: "SUCCESS" },
    { id: 2, timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), agent: "Deployment Agent", action: "Shifted Cloud Run service to 'europe-west1' (Low Carbon)", status: "SUCCESS" },
    { id: 3, timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), agent: "Resource Agent", action: "Identified and deleted 3 idle GCE snapshots", status: "SUCCESS" },
    { id: 4, timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), agent: "Code Agent", action: "Optimized SQL queries in 'api-service' MR #42", status: "SUCCESS" },
    { id: 5, timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), agent: "Compliance Agent", action: "Generated weekly sustainability report", status: "SUCCESS" },
  ];

  const projects = [
    { id: 101, name: "frontend-app", status: "success", lastPipeline: "2m 30s", lastOptimization: "2026-03-24", carbonSaved: "12kg" },
    { id: 102, name: "api-service", status: "running", lastPipeline: "5m 12s", lastOptimization: "2026-03-23", carbonSaved: "45kg" },
    { id: 103, name: "data-processor", status: "failed", lastPipeline: "12m 45s", lastOptimization: "2026-03-20", carbonSaved: "8kg" },
    { id: 104, name: "auth-module", status: "success", lastPipeline: "1m 15s", lastOptimization: "2026-03-24", carbonSaved: "2kg" },
  ];

  // --- API Routes ---

  app.get("/api/metrics", (req, res) => {
    // Simulate slight changes for "live" feel
    const jitter = () => (Math.random() - 0.5) * 0.1;
    res.json({
      ...metrics,
      carbonSavings: parseFloat((metrics.carbonSavings + jitter()).toFixed(2)),
    });
  });

  app.get("/api/projects", (req, res) => {
    res.json(projects);
  });

  app.get("/api/agent-logs", (req, res) => {
    res.json(agentLogs);
  });

  app.post("/api/run-agents", (req, res) => {
    const newLog = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      agent: "Manual Trigger",
      action: "Global optimization sweep initiated by user",
      status: "SUCCESS",
    };
    agentLogs = [newLog, ...agentLogs];
    res.json({ message: "Optimization started", log: newLog });
  });

  app.get("/api/infra", (req, res) => {
    res.json({
      currentRegion: "us-central1",
      recommendedRegion: "europe-west1",
      carbonIntensity: {
        "us-central1": 450,
        "europe-west1": 120,
        "asia-east1": 580,
      },
      usage: {
        cpu: 42,
        memory: 68,
        idleResources: 4,
      }
    });
  });

  app.get("/api/report", (req, res) => {
    res.json({
      summary: "March 2026 Sustainability Report",
      totalCarbonSaved: "142.5 kg CO2e",
      efficiencyGain: "31%",
      topOptimizedProject: "api-service",
      complianceStatus: "PASSED",
    });
  });

  // --- Vite Integration ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

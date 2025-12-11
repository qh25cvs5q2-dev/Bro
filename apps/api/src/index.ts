import cors from "cors";
import express from "express";

import { getApiEnv } from "@bricabroc/env";

import { prisma } from "./prisma";

const env = getApiEnv();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: env.CORS_ORIGIN ?? true,
  }),
);

app.get("/health", (_req, res) => {
  res.status(200).json({
    ok: true,
    service: "bricabroc-api",
    time: new Date().toISOString(),
  });
});

app.get("/api/brand", (_req, res) => {
  res.status(200).json({
    name: "Bricabroc",
    tagline: "Curated curiosities, one find at a time.",
  });
});

app.get("/api/db/ping", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : "Unknown error",
    });
  }
});

const server = app.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`bricabroc-api listening on :${env.PORT}`);
});

async function shutdown(signal: string) {
  // eslint-disable-next-line no-console
  console.log(`Received ${signal}, shutting down...`);
  server.close(() => {
    void prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

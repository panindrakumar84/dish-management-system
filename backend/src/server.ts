import express, { Application, Request, Response } from "express";
import cors from "cors";
import { pool } from "@/config/database";
import config from "@/config/index";
import dishRoutes from "@/routes/dishRoutes";
import { sseService } from "@/services/sseService";
import sseRoutes from "@/routes/sseRoutes";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api", dishRoutes);
app.use("/api", sseRoutes);

app.get("/health", async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error);

    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

sseService.initialize();

process.on("SIGTERM", async () => {
  console.log("Shutting down gracefully...");
  await sseService.shutdown();
  await pool.end();
  process.exit(0);
});

app.listen(config.port, () => {
  console.log(`Server running on port http://localhost:${config.port}`);
});

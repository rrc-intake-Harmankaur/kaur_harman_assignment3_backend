import express from "express";
import eventRoutes from "./api/v1/routes/routes";

const app = express();
app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  return res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

app.use("/api/v1", eventRoutes);

export default app;
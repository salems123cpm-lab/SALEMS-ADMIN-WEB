
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-api-secret");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});
const startedAt = Date.now();
let lastHeartbeat = null;

app.get("/", (req, res) => {
  res.json({
    name: "SALEMS ADMIN WEB API",
    status: "online"
  });
});

app.get("/healthz", (req, res) => {
  res.status(200).json({ ok: true });
});

app.post("/heartbeat", (req, res) => {
  const secret = req.get("x-api-secret");

  if (!process.env.API_SECRET || secret !== process.env.API_SECRET) {
    return res.status(401).json({
      error: "No autorizado"
    });
  }

  lastHeartbeat = Date.now();

  res.json({
    success: true,
    message: "Heartbeat recibido"
  });
});

app.get("/status", (req, res) => {
  const online =
    lastHeartbeat !== null &&
    Date.now() - lastHeartbeat < 90000;

  res.json({
    status: online ? "online" : "offline",
    service: "SALEMS ADMIN",
    api: "online",
    botLastSeen: lastHeartbeat
      ? new Date(lastHeartbeat).toISOString()
      : null,
    uptime: Math.floor((Date.now() - startedAt) / 1000)
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("SALEMS ADMIN API iniciada en puerto " + PORT);
});

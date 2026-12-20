
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

let startedAt = Date.now();

app.get("/", (req, res) => {
  res.json({
    name: "SALEMS ADMIN WEB API",
    status: "online"
  });
});

app.get("/healthz", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/status", (req, res) => {
  res.json({
    status: "online",
    service: "SALEMS ADMIN",
    uptime: Math.floor((Date.now() - startedAt) / 1000)
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("SALEMS ADMIN API iniciada en puerto " + PORT);
});

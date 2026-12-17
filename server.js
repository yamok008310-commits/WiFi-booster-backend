
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}));

app.get("/", (req, res) => {
  res.json({
    name: "WiFi Booster",
    status: "online"
  });
});

app.get("/health", (req, res) => {
  res.json({ healthy: true });
});

app.get("/api/status", (req, res) => {
  res.json({
    app: "WiFi Booster",
    backend: "active",
    advertising: "not connected yet",
    payments: "not connected yet"
  });
});

app.get("/api/speed-test", (req, res) => {
  res.json({
    message: "Backend connection successful",
    time: new Date().toISOString()
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("WiFi Booster backend running on port " + PORT);
});

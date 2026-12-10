import express from "express";
import router from "./routers/router.js";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.use(router);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

export default app;
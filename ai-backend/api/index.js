import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("AI backend running");
});

export default app;

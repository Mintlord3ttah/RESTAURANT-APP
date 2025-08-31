import express from "express";
import "dotenv/config";
import { ENV } from "./config/env.js";

const app = express();
const PORT = ENV.PORT;

app.get("/api/health", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});

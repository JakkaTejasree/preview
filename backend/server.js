import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Server Running Successfully");
});

app.use("/api/auth", authRoutes);
app.use("/api/application", applicationRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
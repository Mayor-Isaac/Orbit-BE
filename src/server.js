import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import guardianRoutes from "./routes/guardianRoutes.js";
import { setupSwagger } from "./config/swagger.js";

await connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/students", studentRoutes);
app.use("/api/guardians", guardianRoutes);

// Mount Swagger UI at /api-docs
setupSwagger(app);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

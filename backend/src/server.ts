import express from "express";
import cors from "cors";

import pool from "./db/index.js";
import patientsRoutes from "./routes/patients.routes.js";

const app = express();

const PORT = 5050;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Baby Health Record API is running",
  });
});

// Patients routes
app.use("/patients", patientsRoutes);

// Database connection
pool.connect()
  .then(() => {
    console.log("PostgreSQL connected successfully");
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
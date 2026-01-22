import express, { Express } from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/database";
import parkingRoutes from "./routes/parkings";

dotenv.config();

// hello world
const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/parkings", parkingRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

// Error handling middleware
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message || "Internal server error",
    });
  }
);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   - GET    /api/parkings        (get all parkings)`);
  console.log(`   - GET    /api/parkings/:id    (get parking by ID)`);
  console.log(`   - POST   /api/parkings        (create new parking)`);
  console.log(`   - PUT    /api/parkings/:id    (update parking)`);
  console.log(`   - DELETE /api/parkings/:id    (delete parking)`);
  console.log(`🏥 Health check: GET /health`);
});

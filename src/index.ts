import express from "express";
const app = express();
import cors from 'cors';
import { connectDB, disconnectDB } from "./config/db.js";
import { corsOptions } from "./config/corsOptions.js";
import cookieParser from 'cookie-parser';

// Route Imports
import authRoutes from "./routes/authRoutes.js";
import accountRoutes from "./routes/accountRoutes.js";
// Route Imports

const PORT = 5000;
connectDB();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//  Cross Origin Resource Sharing
app.use(cors(corsOptions));
// Middleware for cookies
app.use(cookieParser());

// App Routes
app.use("/auth", authRoutes);
app.use("/account", accountRoutes);
// App Routes

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Handle unhandled promise rejections (e.g., database connection errors)
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disconnectDB();
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully");
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});

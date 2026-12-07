import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";

import productRouter from "./routes/productRoutes.js";
import { requestTime } from "./middleware/requestTime.js";
import { connectDatabase } from "./data/mongoClient.js";

const app = express();

const PORT = process.env.PORT ?? 3000;

// Parse JSON from Postman requests
app.use(express.json());
app.use(
  cors({ origin: ["http://localhost:4200", " http://localhost:59771/"] }),
);

// Log requests during development
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Add request time
app.use(requestTime);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Product API is running",
  });
});

// Product API routes
app.use("/api/v1/products", productRouter);

// Handle routes that do not exist
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "Route not found",
  });
});

// Error handling
app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    status: "error",
    message:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Something went wrong on the server",
  });
});

async function startServer() {
  try {
    await connectDatabase();
    // Start server
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("could not start the application:", error.message);
    process.exit(1);
  }
}

startServer();

import express from "express";
import cors from "cors";
import errorHandler from "./src/middleware/errorHandler.js";
import { HTTP_STATUS } from "./src/config/http.js";
import OrderRoute from "./src/routes/Order.route.js";

const app = express();

// Middlewares
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get("/check-health", (req, res) => {
  res.status(HTTP_STATUS.OK).json({
    success: true,
    message: "Order Management API is running...",
  });
});

app.use("/api/v1/orders", OrderRoute);

// app.use(errorHandler);

export default app;
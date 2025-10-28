import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import SalesRouter from "./api/sales/index.js";
import InventoryRouter from "./api/inventory/index.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Connect to MongoDB
// TODO: connect to MongoDB

// Mount domain routes
app.use("/api/sales", SalesRouter);
app.use("/api/inventory", InventoryRouter);

// Global error handler
// TODO: Add error handler

export default app;

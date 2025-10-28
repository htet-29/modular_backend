import express from "express";
import SalesController from "./sales.controller.js";
// TODO: import auth middleware

const router = express.Router();

router.post("/", SalesController.create);
router.get("/today", SalesController.getToday);

export default router;

import express from "express";
import InventoryController from "./inventory.controller.js";

const router = express.Router();

router.post("/", InventoryController.create);
router.get("/:sku/check/:qty", InventoryController.check);
router.post("/:sku/reduce/:qty", InventoryController.reduce);

export default router;

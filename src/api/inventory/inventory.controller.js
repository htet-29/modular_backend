import InventoryService from "./inventory.service.js";
import { createItem } from "./inventory.repository.js";

class InventoryController {
  async create(req, res, next) {
    try {
      const item = await createItem(req.body);
      res.status(201).json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async check(req, res, next) {
    try {
      await InventoryService.checkStock(
        req.params.sku,
        parseInt(req.params.qty),
      );
      res.json({ success: true, message: "Stock is sufficient" });
    } catch (err) {
      next(err);
    }
  }

  async reduce(req, res, next) {
    try {
      const updated = await InventoryService.reduceStock(
        req.params.sku,
        parseInt(req.params.qty),
      );
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
}

export default new InventoryController();

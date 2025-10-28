import { findItemBySKU, updateStock } from "./inventory.repository.js";

class InventoryService {
  async checkStock(sku, requireQty) {
    const item = await findItemBySKU(sku);
    if (!item) throw new Error(`Item with SKU ${sku} not found`);
    if (item.quantity < requireQty)
      throw new Error(`Insufficient stock for ${item.itemName}`);
    return true;
  }

  async reduceStock(sku, qtyToReduce) {
    const item = await findItemBySKU(sku);
    if (!item) throw new Error(`Item with SKU ${sku} not found`);
    if (item.quantity < qtyToReduce)
      throw new Error(`Not enough stock for ${sku}`);

    const newQty = item.quantity - qtyToReduce;
    const updated = await updateStock(sku, newQty);
    return updated;
  }
}

export default new InventoryService();

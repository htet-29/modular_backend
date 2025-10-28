import Inventory from "./inventory.model.js";

export async function findItemBySKU(sku) {
  return await Inventory.findOne({ sku });
}

export async function updateStock(sku, newQuantity) {
  return await Inventory.findOneAndUpdate(
    { sku },
    { quantity: newQuantity },
    { new: true },
  );
}

export async function createItem(itemData) {
  const item = new Inventory(itemData);
  return await item.save();
}

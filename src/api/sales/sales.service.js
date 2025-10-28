import Sale from "./sales.model.js";

class SalesService {
  async createSale(saleData) {
    // Check inventory for each item
    for (const item of saleData.items) {
      // TODO: check items in Inventory
    }

    // Save sale record
    const sale = await Sale.create(saleData);

    // Update inventory
    for (const item of sale.items) {
      // TODO: update (reduce) stock in Inventory
    }

    return sale;
  }

  async getDailySales(date = new Date()) {
    const start = new Date(date.setHours(0, 0, 0, 0));
    const end = new Date(date.setHours(23, 59, 59, 999));
    return Sale.find({ date: { $gte: start, $lte: end } });
  }
}

export default new SalesService();

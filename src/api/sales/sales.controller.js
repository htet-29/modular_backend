import SalesService from "./sales.service.js";

class SalesController {
  async create(req, res, next) {
    try {
      const sale = await SalesService.createSale(req.body);
      res.status(201).json({ success: true, data: sale });
    } catch (err) {
      next(err);
    }
  }

  async getToday(req, res, next) {
    try {
      const sales = await SalesService.getDailySales();
      res.status(200).json({ success: true, data: sales });
    } catch (err) {
      next(err);
    }
  }
}

export default new SalesController();

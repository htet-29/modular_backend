import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import Inventory from "../inventory.model.js";
import InventoryService from "../inventory.service.js";

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Inventory Service", () => {
  beforeEach(async () => {
    await Inventory.deleteMany();
    await Inventory.create({
      itemName: "Test Item",
      sku: "ITEM001",
      quantity: 10,
      costPrice: 50,
      sellingPrice: 80,
    });
  });

  it("should confirm stock is sufficient", async () => {
    const result = await InventoryService.checkStock("ITEM001", 5);
    expect(result).toBe(true);
  });
});

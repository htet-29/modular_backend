import mongoose from "mongoose";

const SaleSchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    items: [
      {
        itemId: { type: mongoose.Schema.Types.ObjectId, ref: "InventoryItem" },
        name: String,
        quantity: Number,
        price: Number,
        total: Number,
      },
    ],
    subTotal: Number,
    discount: Number,
    tax: Number,
    grandTotal: Number,
    paymentMethod: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

SaleSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

export default mongoose.model("Sale", SaleSchema);

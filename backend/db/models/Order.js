import { Schema, model } from "mongoose";

const orderSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  products: [
    {
      product: { type: Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, default: 1 }
    }
  ],
  total: Number,
  status: { type: String, default: "Pending" }
}, { timestamps: true });

const Order = model("Order", orderSchema);
export default Order;
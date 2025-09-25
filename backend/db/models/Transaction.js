import { Schema, model } from "mongoose";

const transactionSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  order: { type: Schema.Types.ObjectId, ref: "Order", required: true },
  amount: Number,
  status: { type: String, default: "Pending" },
  paymentMethod: String
}, { timestamps: true });

export default model("Transaction", transactionSchema);
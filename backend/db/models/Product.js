import { Schema, model } from "mongoose";

const productSchema = new Schema({
  name: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, ref: "Category" },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  description: String,
  image: String
}, { timestamps: true });

const Product = model("Product", productSchema);
export default Product;
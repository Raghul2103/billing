import mongoose from "mongoose";

const saleItemSchema = new mongoose.Schema({
  productId: {
    type: String,
    required: true,
  },
  productName: {
    type: String,
    default: "",
  },
  name: {
    type: String,
    default: "",
  },
  qty: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  cgstPercent: {
    type: Number,
    default: 0,
  },
  sgstPercent: {
    type: Number,
    default: 0,
  },
  igstPercent: {
    type: Number,
    default: 0,
  },
  cgstAmount: {
    type: Number,
    default: 0,
  },
  sgstAmount: {
    type: Number,
    default: 0,
  },
  igstAmount: {
    type: Number,
    default: 0,
  },
  gstPercent: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    required: true,
  },
});

const saleSchema = new mongoose.Schema(
  {
    customer: {
      type: String,
      default: "Walk-in",
    },
    gstMode: {
      type: String,
      default: "without",
    },
    items: [saleItemSchema],
    grandTotal: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Sale", saleSchema);

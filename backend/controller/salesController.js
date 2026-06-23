import Sale from "../model/Sale.js";
import Product from "../model/Product.js";

/* ================= CREATE SALE ================= */
export const createSale = async (req, res) => {
  try {
    const { customer, gstMode, items, grandTotal, total } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        msg: "Sale items are required",
      });
    }

    // Determine total and grandTotal (if one is missing, fallback to the other)
    const finalTotal = total !== undefined ? total : grandTotal;
    const finalGrandTotal = grandTotal !== undefined ? grandTotal : total;

    if (finalTotal === undefined) {
      return res.status(400).json({
        success: false,
        msg: "Total or Grand Total is required",
      });
    }

    const sale = await Sale.create({
      customer,
      gstMode,
      items,
      grandTotal: finalGrandTotal,
      total: finalTotal,
      createdBy: req.user?.userId,
    });

    // 🔻 Adjust inventory stock in the database
    for (const item of items) {
      if (item.productId) {
        try {
          await Product.findByIdAndUpdate(item.productId, {
            $inc: { stock: -item.qty },
          });
        } catch (err) {
          console.error(`Failed to adjust stock for product ${item.productId}:`, err.message);
        }
      }
    }

    res.status(201).json({
      success: true,
      sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= GET ALL SALES ================= */
export const getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find().sort("-createdAt");
    res.status(200).json({
      success: true,
      count: sales.length,
      sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

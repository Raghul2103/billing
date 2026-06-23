import Purchase from "../model/Purchase.js";
import Product from "../model/Product.js";

/* ================= CREATE PURCHASE ================= */
export const createPurchase = async (req, res) => {
  try {
    const { supplierId, supplierName, items } = req.body;

    if (!supplierId || !supplierName || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        msg: "Supplier details and items are required",
      });
    }

    const purchase = await Purchase.create({
      supplierId,
      supplierName,
      items,
      createdBy: req.user?.userId,
    });

    // 📦 Increment product stock in DB
    for (const item of items) {
      if (item.productId) {
        try {
          await Product.findByIdAndUpdate(item.productId, {
            $inc: { stock: item.qty },
          });
        } catch (err) {
          console.error(`Failed to adjust stock for product ${item.productId}:`, err.message);
        }
      }
    }

    res.status(201).json({
      success: true,
      purchase,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

/* ================= GET ALL PURCHASES ================= */
export const getAllPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find().sort("-createdAt");
    res.status(200).json({
      success: true,
      count: purchases.length,
      purchases,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

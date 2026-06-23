import express from "express";
import { createPurchase, getAllPurchases } from "../controller/purchaseController.js";
import { authGuard } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(authGuard, createPurchase)
  .get(authGuard, getAllPurchases);

export default router;

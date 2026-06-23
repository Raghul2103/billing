import express from "express";
import { createSale, getAllSales } from "../controller/salesController.js";
import { authGuard } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(authGuard, createSale)
  .get(authGuard, getAllSales);

export default router;

import express from "express";
import {
  createVendor,
  getAllVendors,
  getVendor,
  updateVendor,
  deleteVendor,
} from "../controller/vendorController.js";
import { authGuard } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(authGuard, createVendor)
  .get(authGuard, getAllVendors);

router.route("/:id")
  .get(authGuard, getVendor)
  .patch(authGuard, updateVendor)
  .delete(authGuard, deleteVendor);

export default router;

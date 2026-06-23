import express from "express";
import {
  createCustomer,
  getAllCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controller/customerController.js";
import { authGuard } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(authGuard, createCustomer)
  .get(authGuard, getAllCustomers);

router.route("/:id")
  .get(authGuard, getCustomer)
  .patch(authGuard, updateCustomer)
  .delete(authGuard, deleteCustomer);

export default router;

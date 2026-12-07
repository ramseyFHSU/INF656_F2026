import express from "express";

import {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import {
  checkProductId,
  validateProductBody,
} from "../middleware/productMiddleware.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Every product request requires an active session.
router.use(requireAuth);

// Runs automatically whenever an API route contains :id.
router.param("id", checkProductId);

router.route("/").get(getAllProducts).post(validateProductBody, createProduct);

router
  .route("/:id")
  .get(getProduct)
  .patch(validateProductBody, updateProduct)
  .delete(deleteProduct);

export default router;

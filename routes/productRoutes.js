const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const authorize = require("../middleware/authorize");

// routes
router.post(
  "/",
  authorize("produits", "create"),
  productController.createProduct,
);
router.get("/", authorize("produits", "read"), productController.getProducts);
router.get("/:id", authorize("produits", "read"), productController.getProduct);
router.put(
  "/:id",
  authorize("produits", "update"),
  productController.updateProduct,
);
router.delete(
  "/:id",
  authorize("produits", "delete"),
  productController.deleteProduct,
);

module.exports = router;

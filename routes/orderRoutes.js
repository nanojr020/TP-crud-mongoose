const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const authorize = require("../middleware/authorize");

// routes
router.post("/", authorize("commandes", "create"), orderController.createOrder);
router.get("/", authorize("commandes", "read"), orderController.getOrders);
router.get("/:id", authorize("commandes", "read"), orderController.getOrder);
router.put(
  "/:id",
  authorize("commandes", "update"),
  orderController.updateOrder,
);
router.delete(
  "/:id",
  authorize("commandes", "delete"),
  orderController.deleteOrder,
);

module.exports = router;

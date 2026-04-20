const express = require("express");
const router = express.Router();
const clientController = require("../controllers/clientController");
const authorize = require("../middleware/authorize");

// routes
router.post("/", authorize("clients", "create"), clientController.createClient);
router.get("/", authorize("clients", "read"), clientController.getClients);
router.get("/:id", authorize("clients", "read"), clientController.getClient);
router.put(
  "/:id",
  authorize("clients", "update"),
  clientController.updateClient,
);
router.delete(
  "/:id",
  authorize("clients", "delete"),
  clientController.deleteClient,
);

module.exports = router;

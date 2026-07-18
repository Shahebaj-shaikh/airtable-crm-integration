const express = require("express");
const router = express.Router();

const {
  getCustomers,
  searchCustomer,
  createCustomer,
  updateCustomer,
} = require("../controllers/customerController");

router.get("/customers", getCustomers);
router.get("/customers/search", searchCustomer);
router.post("/customers", createCustomer);
router.patch("/customers/:id", updateCustomer);

module.exports = router;
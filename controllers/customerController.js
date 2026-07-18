const service = require("../services/airtableService");

// Get All Customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await service.getAllCustomers();
    res.status(200).json(customers);
  } catch (err) {
    console.error("GET CUSTOMERS ERROR:");
    console.error(err.response?.data || err.message);

    res.status(err.response?.status || 500).json({
      success: false,
      error: err.response?.data || err.message,
    });
  }
};

// Search Customer
exports.searchCustomer = async (req, res) => {
  try {
    const { name } = req.query;

    const customer = await service.getCustomerByName(name);

    res.status(200).json(customer);
  } catch (err) {
    console.error("SEARCH CUSTOMER ERROR:");
    console.error(err.response?.data || err.message);

    res.status(err.response?.status || 500).json({
      success: false,
      error: err.response?.data || err.message,
    });
  }
};

// Create Customer
exports.createCustomer = async (req, res) => {
  try {
    console.log("========== CREATE CUSTOMER ==========");
    console.log("Request Body:");
    console.log(req.body);

    const customer = await service.createCustomer(req.body);

    console.log("Customer Created:");
    console.log(customer);

    res.status(201).json(customer);
  } catch (err) {
    console.log("========== CREATE CUSTOMER ERROR ==========");

    console.log("Status Code:");
    console.log(err.response?.status);

    console.log("Error Data:");
    console.log(JSON.stringify(err.response?.data, null, 2));

    console.log("==========================================");

    res.status(err.response?.status || 500).json(
      err.response?.data || {
        success: false,
        error: err.message,
      }
    );
  }
};

// Update Customer
exports.updateCustomer = async (req, res) => {
  try {
    console.log("========== UPDATE CUSTOMER ==========");
    console.log("Record ID:", req.params.id);
    console.log("Request Body:", req.body);

    const updated = await service.updateCustomer(
      req.params.id,
      req.body
    );

    console.log("Updated Successfully");

    res.status(200).json(updated);
  } catch (err) {
    console.log("========== UPDATE CUSTOMER ERROR ==========");

    console.log("Status Code:");
    console.log(err.response?.status);

    console.log("Error Data:");
    console.log(JSON.stringify(err.response?.data, null, 2));

    console.log("==========================================");

    res.status(err.response?.status || 500).json(
      err.response?.data || {
        success: false,
        error: err.message,
      }
    );
  }
};
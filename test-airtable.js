// const { testConnection } = require("./services/airtableService");

// async function run() {

//     const data = await testConnection();

//     console.log(data);

// }

// run();













const {
  testConnection,
  searchRecords,
  createRecord,
  updateRecord,
} = require("./services/airtableService");

async function run() {
  console.log("===== Existing Records =====");
  console.log(await testConnection());

  console.log("\n===== Search Rahul =====");
  const rahul = await searchRecords("Rahul");
  console.log(rahul);

  console.log("\n===== Create New Customer =====");
  const newCustomer = await createRecord({
    Name: "Shahebaj",
    Phone: "9999999999",
    Email: "shahebaj@gmail.com",
    City: "Pusad",
    Status: "Active",
  });

  console.log(newCustomer);

  console.log("\n===== Update Customer =====");

  const updated = await updateRecord(newCustomer.id, {
    Status: "Premium",
  });
  
  const inventory = await getInventory();

    console.log("Inventory");
    console.log(inventory);

  console.log(updated);
}

run();



// const express = require("express");

// const app = express();

// app.use(express.json());

// app.listen(5000, () => {
//     console.log("Server Running");
// });










const express = require("express");
const customerRoutes = require("./routes/customerRoutes");

const app = express();

app.use(express.json());

// Routes
app.use("/api", customerRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
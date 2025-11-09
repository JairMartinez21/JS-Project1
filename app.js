// Import required modules
const express = require("express");
const path = require("path");
const vehiclesData = require("./data/vehicles.json"); // Import the JSON data

// Initialize the Express app
const app = express();

// Set the port
const PORT = process.env.PORT || 3000;

// --- Middleware ---
// Serve static files (HTML, CSS, JS) from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// --- API Route ---
// This is the endpoint your front-end will fetch data from
app.get("/api/vehicles", (req, res) => {
  // Send the imported JSON data as a response
  res.json(vehiclesData);
});

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

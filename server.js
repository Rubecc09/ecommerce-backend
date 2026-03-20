// Step 6: Create Express API Server
// File: server.js

// Import required packages
const express = require("express");
const cors = require("cors");

// Import product data from the data folder
const products = require("./data/products");

// Create an Express application
const app = express();

// Enable CORS so React can access this backend
app.use(cors());

// Middleware to allow JSON request bodies
app.use(express.json());

/*
 API Endpoint: GET /api/products
 Purpose: Return all products as JSON
*/
app.get("/api/products", (req, res) => {
  res.json(products); // Send product array back to the client
});

/* Task 2: Create a Categories API Endpoint
 Purpose: Return a list of unique categories extracted from the product data
*/
app.get("/api/categories", (req, res) => {
  // Extract all categories from the products array
  const categories = products.map(product => product.category);
  
  // Use Set to remove duplicates and convert back to an array
  const uniqueCategories = [...new Set(categories)];
  
  res.json(uniqueCategories); // Expected: ["Clothing", "Accessories", "Electronics"]
});

/*
 Root Route: Just to confirm the server works
*/
app.get("/", (req, res) => {
  res.send("E-Commerce Product API is running...");
});

// Start server on port 5000
app.listen(5000, () => {
  console.log("Backend server running at http://localhost:5000");
});
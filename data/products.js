// Dummy Product Data for E-Commerce API
// In real e-commerce systems, this would come from a database.
// This format matches the React ProductCard component structure

const products = [
  {
    id: 1,
    name: "Running Shoes",
    category: "Clothing", // Added Category
    image: "https://via.placeholder.com/300x200",
    price: 1200,
    oldPrice: 1500,
    rating: 4,
    discount: 20,
  },
  {
    id: 2,
    name: "Backpack",
    category: "Accessories", // Added Category
    image: "https://via.placeholder.com/300x200",
    price: 900,
    oldPrice: 1100,
    rating: 5,
    discount: 15,
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics", // Added Category
    image: "https://via.placeholder.com/300x200",
    price: 2500,
    oldPrice: 3000,
    rating: 3,
    discount: 10,
  },
  {
    id: 4,
    name: "Wireless Headphones",
    category: "Electronics", // Added Category
    image: "https://via.placeholder.com/300x200",
    price: 1800,
    oldPrice: 2200,
    rating: 4,
    discount: 18,
  },
  {
    id: 5,
    name: "Laptop Bag",
    category: "Accessories", // Added Category
    image: "https://via.placeholder.com/300x200",
    price: 1400,
    oldPrice: 1700,
    rating: 5,
    discount: 12,
  },
];

// Export the products array so Express can return it in API responses
module.exports = products;
import mongoose from "mongoose";

// Connect to MongoDB
await mongoose.connect("mongodb://localhost:27017/test");

// Insert test restaurant
const result = await mongoose.connection.collection("restaurants").insertOne({
  nom: "Pizza Palace",
  description: "Delicious Italian Pizzas",
  adresse: "123 Main Street",
  telephone: "555-1234",
  image: "https://via.placeholder.com/300",
  rating: 4.5,
  tempsLivraison: 30,
  fraisLivraison: 2.99,
  createdAt: new Date()
});

console.log("✅ Restaurant inserted:", result.insertedId);
await mongoose.connection.close();

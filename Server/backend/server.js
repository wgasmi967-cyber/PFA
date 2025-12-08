// server.js    UN SEUL FICHIER, TOUT EST ICI
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./database/mongo.js";
import authRoutes from "./routes/authRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";

dotenv.config(); // charge .env

const app = express();

// Load frontend origin from env or default
const FRONTEND_ORIGIN = process.env.FRONTEND_URL || "http://localhost:3000";

// CORS - must be before routes and body parsers
app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"]
}));

// Parsers
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantRoutes);

// Route de test rapide
app.get("/", (req, res) => {
  res.send("Delivery App Backend is ALIVE");
});

//  D�marrage 
const PORT = process.env.PORT || 5000;

connectDB() // connexion MongoDB
  .then(() => {
    //  on attend que Mongo soit connect� avant de lancer le serveur
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:` + PORT);
    })
    })
  .catch((err) => {
    console.error("Impossible de connecter MongoDB :", err.message);
    process.exit(1);
  });

import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  adresse: { type: String, required: true },
  telephone: { type: String },
  image: { type: String }, // URL to restaurant image
  rating: { type: Number, default: 0, min: 0, max: 5 },
  tempsLivraison: { type: Number, default: 30 }, // in minutes
  fraisLivraison: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Restaurant', restaurantSchema);

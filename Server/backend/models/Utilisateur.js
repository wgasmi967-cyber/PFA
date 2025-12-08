// models/Utilisateur.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const utilisateurSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true });

// Hash password before saving
utilisateurSchema.pre('save', async function () {
  if (!this.isModified('passwordHash')) return;
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
});

// Méthode d'instance pour vérifier le mot de passe
utilisateurSchema.methods.verifierPassword = async function (password) {
  return bcrypt.compare(password, this.passwordHash);
};

// Alias English name to avoid mismatch with other code
utilisateurSchema.methods.verifyPassword = utilisateurSchema.methods.verifierPassword;

const Utilisateur = mongoose.model('Utilisateur', utilisateurSchema);

export default Utilisateur;

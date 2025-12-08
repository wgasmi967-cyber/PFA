// controllers/AuthController.js
import AuthService from "../services/AuthService.js";
import Utilisateur from "../models/Utilisateur.js";

export const register = async (req, res) => {
  try {
    console.log("🔥 RAW BODY RECEIVED:", req.body);

    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    const existingUser = await Utilisateur.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Utilisateur d�j� existant" });
    }

    // Password will be hashed automatically by Utilisateur.pre('save') hook
    const utilisateur = new Utilisateur({ email, passwordHash: password });
    await utilisateur.save();

    const token = await AuthService.createSession(utilisateur);
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      // In dev (localhost) use 'lax' so cookie is sent; in production use 'none' with secure
      sameSite: process.env.NODE_ENV === "production" ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      message: "Inscription r�ussie",
      user: {
        id: utilisateur._id,
        email: utilisateur.email
      }
    });
  } catch (err) {
  console.error("🔥 REGISTER ERROR:", err);
  res.status(500).json({
    message: "Erreur lors de l'inscription",
    error: err.message // TEMP to debug
  });
}
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const utilisateur = await AuthService.findUserByEmail(email);
    await AuthService.verifyPassword(utilisateur, password);
    const token = await AuthService.createSession(utilisateur);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      message: "Connexion r�ussie",
      user: {
        id: utilisateur._id,
        email: utilisateur.email
      }
    });
  } catch (err) {
    if (err.message === "email introuvable") {
      return res.status(404).json({ message: "Utilisateur inexistant" });
    }
    if (err.message === "password incorrect") {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const me = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.userId).select("-passwordHash");
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.json({
      user: {
        id: utilisateur._id,
        email: utilisateur.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.json({ message: "Déconnexion réussie" });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la déconnexion" });
  }
};

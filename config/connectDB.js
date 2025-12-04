// config/connectDB.js
// Configuration de la connexion à la base de données MongoDB avec Mongoose
// Importer mongoose
const mongoose = require("mongoose");
// Fonction de connexion à la base de données
const connectDB = async () => {
  // Essayer de se connecter à la base de données
  try {
    // Utiliser la variable d'environnement MONGO_URI pour la connexion
    await mongoose.connect(process.env.MONGO_URI);
    // Afficher un message de succès
    console.log("Database connected successfully ✅");
    // Gérer les erreurs de connexion
  } catch (error) {
    // Afficher un message d'erreur
    console.log("Database connection failed ❌", error);
    // Quitter le processus avec un code d'erreur
    process.exit(1);
  }
};
// Exporter la fonction de connexion à la base de données
module.exports = connectDB;
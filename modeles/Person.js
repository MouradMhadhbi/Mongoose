// modeles/Person.js
// Schema et modèle Mongoose pour une personne
// Importer mongoose
const mongoose = require("mongoose");
// Définir le schéma de la personne
const personSchema = new mongoose.Schema({
    // Définir les champs du schéma
    // Champ nom de type chaîne de caractères
    name: {
    // Type de données et contraintes
    type: String,
    // Champ obligatoire
    required: true,
    // Supprimer les espaces inutiles
    trim: true,
    // Valeur unique
    unique: true,
},
    // Champ âge de type nombre
    age: Number,
    // Champ aliments favoris de type tableau
    favoriteFoods: {
        // Tableau de chaînes de caractères
        type: [String],
        // Valeur par défaut
        default: [],
    },
})
// Créer le modèle Person à partir du schéma
const Person = mongoose.model("Person", personSchema);
// Exporter le modèle Person
module.exports = Person;
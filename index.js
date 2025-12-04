// index.js
//importer les modules
//express
const express = require("express");
//dotenv
require("dotenv").config();
//app express
const app = express();
//middleware
app.use(express.json());
//connect to DataBase
const connectDB = require("./config/connectDB");
connectDB();
//routes
//route test
app.get("/", (req, res) => {
  res.end("BONJOURS");
});
//---------------------------------debut de page-----------------------------------------------------
//TODO
//importer le modele Person
const Person = require("./modeles/Person");
//Insertion d'une personne
const createAndSavePerson = async (newperson) => {
  // Créer une nouvelle instance du modèle Person
  try {
    // Créer une nouvelle instance du modèle Person
    const PersonNew = new Person(newperson);
    // Enregistrer la nouvelle personne dans la base de données
    await PersonNew.save();
    // Afficher un message de succès avec les détails de la personne créée
    console.log(" ✅ Person created:", PersonNew);
    // Gérer les erreurs lors de la création ou de l'enregistrement
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error creating person:", error);
  }
};
// Exemple d'utilisation
let person = {
  name: "Mourad",
  age: 27,
  favoriteFoods: ["pizza", "pasta", "burger"],
};
createAndSavePerson(person);
//Insertion des plusieurs pernsonnes
const createManyPeople = async (array) => {
  // Utiliser la méthode insertMany pour ajouter plusieurs personnes
  try {
    // Insérer plusieurs personnes dans la base de données
    const result = await Person.insertMany(array);
    // Afficher un message de succès avec les détails des personnes ajoutées
    console.log(" ✅ Multiple persons added:", result);
    // Gérer les erreurs lors de l'insertion
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error adding multiple persons:", error);
  }
};
// Exemple d'utilisation
const taberson = [
  { name: "Salim", age: 22, favoriteFoods: ["salade", "sushi", "ramen"] },
  { name: "Ahmed", age: 30, favoriteFoods: ["couscous", "tajine", "kebabs"] },
  { name: "Sara", age: 25, favoriteFoods: ["ramen", "dumplings", "sushi"] },
  { name: "Lina", age: 28, favoriteFoods: ["paella", "tapas", "gazpacho"] },
  { name: "Omar", age: 35, favoriteFoods: ["shawarma", "falafel", "hummus"] },
  { name: "Nina", age: 24, favoriteFoods: ["pasta", "gelato", "tiramisu"] },
  {
    name: "Youssef",
    age: 29,
    favoriteFoods: ["biryani", "naan", "butter chicken"],
  },
];
createManyPeople(taberson);
//Rechercher des personnes par nom
const findByName = async (name) => {
  // Utiliser la méthode find pour rechercher des personnes par nom
  try {
    // Rechercher des personnes dont le nom correspond au paramètre
    const persons = await Person.find({ name: name });
    // Afficher un message de succès avec les détails des personnes trouvées
    console.log(" ✅ Persons found by name:", persons);
    // Gérer les erreurs lors de la recherche
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error finding persons by name:", error);
  }
};
findByName("Mourad");
//Rechercher des personnes par aliments favoris
const findOneByFood = async (food) => {
  // Utiliser la méthode find pour rechercher des personnes par aliments favoris
  try {
    // Rechercher des personnes dont les aliments favoris incluent le paramètre
    const persons = await Person.find({ favoriteFoods: food });
    // Afficher un message de succès avec les détails des personnes trouvées
    console.log(" ✅ Persons found by favorite food:", persons);
    // Gérer les erreurs lors de la recherche
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error finding persons by favorite food:", error);
  }
};
findOneByFood("pizza");
//Rechercher une personne par ID
const findpersonById = async (id) => {
  // Utiliser la méthode findById pour rechercher une personne par ID
  try {
    // Rechercher une personne dont l'ID correspond au paramètre
    const person = await Person.findById(id);
    // Afficher un message de succès avec les détails de la personne trouvée
    console.log(" ✅ Person found:", person);
    // Gérer les erreurs lors de la recherche
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error finding person by ID:", error);
  }
};
findpersonById("69314ecab277e632ffa301bc");
// Récupérer tous les documents
const getAll = async () => {
  // Utiliser la méthode find pour récupérer tous les documents
  try {
    // Récupérer tous les documents de la collection Person
    const persons = await Person.find();
    // Afficher un message de succès avec les détails des personnes récupérées
    console.log(" ✅ All persons:", persons);
    // Gérer les erreurs lors de la récupération
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error retrieving all persons:", error);
  }
};
getAll();
// Mettre à jour une personne : Trouver, modifier puis enregistrer
const findEditThenSave = async (id, food) => {
  // Utiliser la méthode findById pour trouver une personne par ID, modifier puis enregistrer
  try {
    // Trouver la personne par ID
    const person = await Person.findById(id);
    // Ajouter un aliment aux aliments favoris
    person.favoriteFoods.push(food);
    // Enregistrer les modifications
    await person.save();
    // Afficher un message de succès avec les détails de la personne mise à jour
    console.log(" ✅ Person updated:", person);
    // Gérer les erreurs lors de la mise à jour
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error updating person's favorite foods:", error);
  }
};
findEditThenSave("69314ecab277e632ffa301bc", "hamburger");
// Mettre à jour une personne : Trouver et mettre à jour directement
const findAndUpdate = async (name, age) => {
  // Utiliser la méthode findOneAndUpdate pour trouver une personne par nom et mettre à jour son âge
  try {
    // Trouver la personne par nom et mettre à jour son âge
    const person = await Person.findOneAndUpdate(
      // Critère de recherche
      { name: name },
      // Mise à jour à appliquer
      { age: age },
      // Options : retourner le document mis à jour
      { new: true }
    );
    // Afficher un message de succès avec les détails de la personne mise à jour
    console.log(" ✅ Person updated:", person);
    // Gérer les erreurs lors de la mise à jour
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error updating person's age:", error);
  }
};
findAndUpdate("Mourad", 28);
// Supprimer une personne par ID
const removeById = async (id) => {
  // Utiliser la méthode findByIdAndDelete pour supprimer une personne par ID
  try {
    // Supprimer la personne dont l'ID correspond au paramètre
    const result = await Person.findByIdAndDelete(id);
    // Afficher un message de succès avec les détails de la personne supprimée
    console.log(" ✅ Person deleted:", result);
    // Gérer les erreurs lors de la suppression
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error deleting person by ID:", error);
  }
};
removeById("69314ecab277e632ffa301bc");
// Supprimer plusieurs personnes par nom
const deleteByName = async (name) => {
  // Utiliser la méthode deleteMany pour supprimer plusieurs personnes par nom
  try {
    // Supprimer les personnes dont le nom correspond au paramètre
    const result = await Person.deleteMany({ name: name });
    // Afficher un message de succès avec les détails des personnes supprimées
    console.log(" ✅ Persons deleted by name:", result);
    // Gérer les erreurs lors de la suppression
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error deleting persons by name:", error);
  }
};
deleteByName("Mourad");
// Supprimer plusieurs personnes par aliments favoris
const removeManyPeople = async (food) => {
  // Utiliser la méthode deleteMany pour supprimer plusieurs personnes par aliments favoris
  try {
    // Supprimer les personnes dont les aliments favoris incluent le paramètre
    const result = await Person.deleteMany({ favoriteFoods: food });
    // Afficher un message de succès avec les détails des personnes supprimées
    console.log(" ✅ Persons deleted by favorite food:", result);
    // Gérer les erreurs lors de la suppression
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error deleting persons by favorite food:", error);
  }
};
removeManyPeople("pasta");
// Chaîner des requêtes de recherche
const queryChain = async (food) => {
  // Chaîner des méthodes pour affiner la recherche
  try {
    // Rechercher des personnes dont les aliments favoris incluent le paramètre
    const persons = await Person.find({ favoriteFoods: food })
      .sort({ name: 1 })
      .limit(2)
      .select({ age: 0 });
    // Afficher un message de succès avec les détails des personnes trouvées
    console.log(" ✅ Query chain result:", persons);
    // Gérer les erreurs lors de la chaîne de requêtes
  } catch (error) {
    // Afficher un message d'erreur
    console.error(" ❌ Error in query chain:", error);
  }
};
queryChain("pasta");
//---------------------------------fin de page-----------------------------------------------------
//écouter le serveur
const port = process.env.PORT;
//lancer le serveur
app.listen(port, (err) => {
  err
    ? console.log("erreur ❌", err)
    : console.log(`the server in running on http://localhost:${port}`);
});

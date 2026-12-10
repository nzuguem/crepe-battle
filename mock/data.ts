import type { Db } from "./types.ts";

// Données de démo de Crêpe Battle, cohérentes avec l'énoncé.
// Prix en centimes : 950 = 9,50 €.
// Les galettes (sarrasin) sont sans gluten, les crêpes (froment) en contiennent.

/** Retourne des données neuves : chaque démarrage (et chaque test) repart de zéro. */
export function creerDonnees(): Db {
  return {
    foodTrucks: [
      { id: "FT_01", nom: "Ty Billig", emplacement: "Quai A3", ouvert: true },
      { id: "FT_02", nom: "Gwiniz Du Express", emplacement: "Quai B1", ouvert: true },
      // Pas encore installé : sans emplacement, fermé, carte vide.
      { id: "FT_03", nom: "Krampouezh Breizh", emplacement: null, ouvert: false },
    ],

    plats: [
      // Ty Billig
      { id: "PLAT_01", nom: "Galette complète", prixCentimes: 950, categorie: "SALE", allergenes: ["OEUF", "LAIT"], noteMoyenne: 4.6, foodTruckId: "FT_01" },
      { id: "PLAT_02", nom: "Galette-saucisse", prixCentimes: 700, categorie: "SALE", allergenes: [], noteMoyenne: 4.2, foodTruckId: "FT_01" },
      { id: "PLAT_03", nom: "Galette chèvre-miel-noix", prixCentimes: 1050, categorie: "SALE", allergenes: ["LAIT", "FRUITS_A_COQUE"], noteMoyenne: null, foodTruckId: "FT_01" },
      { id: "PLAT_07", nom: "Crêpe caramel beurre salé", prixCentimes: 550, categorie: "SUCRE", allergenes: ["GLUTEN", "LAIT", "OEUF"], noteMoyenne: 4.8, foodTruckId: "FT_01" },

      // Gwiniz Du Express
      { id: "PLAT_04", nom: "Galette forestière", prixCentimes: 1000, categorie: "SALE", allergenes: ["LAIT", "OEUF"], noteMoyenne: 4.1, foodTruckId: "FT_02" },
      { id: "PLAT_05", nom: "Crêpe chocolat-banane", prixCentimes: 500, categorie: "SUCRE", allergenes: ["GLUTEN", "LAIT", "OEUF"], noteMoyenne: 4.3, foodTruckId: "FT_02" },
      { id: "PLAT_06", nom: "Crêpe noisette", prixCentimes: 600, categorie: "SUCRE", allergenes: ["GLUTEN", "LAIT", "OEUF", "FRUITS_A_COQUE", "SOJA"], noteMoyenne: null, foodTruckId: "FT_02" },
      { id: "PLAT_08", nom: "Crêpe sucre-beurre", prixCentimes: 350, categorie: "SUCRE", allergenes: ["GLUTEN", "LAIT", "OEUF"], noteMoyenne: 3.9, foodTruckId: "FT_02" },
    ],

    commandes: [
      // Ty Billig
      { id: "CMD_038", prenomClient: "Yann", statut: "EN_PREPARATION", lignes: [{ platId: "PLAT_03", quantite: 1 }], foodTruckId: "FT_01" },
      { id: "CMD_039", prenomClient: "Gaëlle", statut: "SERVIE", lignes: [{ platId: "PLAT_02", quantite: 2 }], foodTruckId: "FT_01" },
      { id: "CMD_042", prenomClient: "Maël", statut: "EN_PREPARATION", lignes: [{ platId: "PLAT_01", quantite: 2 }, { platId: "PLAT_07", quantite: 1 }], foodTruckId: "FT_01" },

      // Gwiniz Du Express
      { id: "CMD_040", prenomClient: "Nolwenn", statut: "EN_PREPARATION", lignes: [{ platId: "PLAT_04", quantite: 1 }, { platId: "PLAT_08", quantite: 1 }], foodTruckId: "FT_02" },
      { id: "CMD_041", prenomClient: "Erwan", statut: "EN_PREPARATION", lignes: [{ platId: "PLAT_05", quantite: 2 }], foodTruckId: "FT_02" },
    ],

    prochainNumeroCommande: 43,
  };
}

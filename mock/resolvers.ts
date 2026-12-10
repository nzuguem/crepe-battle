import { GraphQLError } from "graphql";
import type { Allergene, Categorie, Commande, Contexte, Db, FoodTruck, LigneCommande, Plat, StatutCommande } from "./types.ts";

// Un resolver reçoit (parent, arguments, contexte).
// Ici le contexte contient `db`, les tableaux en mémoire de data.ts.

type PasserCommandeInput = {
  foodTruckId: string;
  prenomClient: string;
  lignes: LigneCommande[];
};

// --- Erreurs : le code dans `extensions.code` permet au client de réagir sans lire le message ---

type CodeErreur = "NOT_FOUND" | "VALIDATION" | "BUSINESS_RULE";

function erreur(code: CodeErreur, message: string): GraphQLError {
  return new GraphQLError(message, { extensions: { code } });
}

function trouverFoodTruck(db: Db, id: string): FoodTruck {
  const foodTruck = db.foodTrucks.find((f) => f.id === id);
  if (!foodTruck) throw erreur("NOT_FOUND", `Food truck ${id} introuvable`);
  return foodTruck;
}

function trouverPlat(db: Db, id: string): Plat {
  const plat = db.plats.find((p) => p.id === id);
  if (!plat) throw erreur("NOT_FOUND", `Plat ${id} introuvable`);
  return plat;
}

function trouverCommande(db: Db, id: string): Commande {
  const commande = db.commandes.find((c) => c.id === id);
  if (!commande) throw erreur("NOT_FOUND", `Commande ${id} introuvable`);
  return commande;
}

function sousTotalCentimes(db: Db, ligne: LigneCommande): number {
  return trouverPlat(db, ligne.platId).prixCentimes * ligne.quantite;
}

export const resolvers = {
  Query: {
    foodTruck: (_: unknown, { nom }: { nom: string }, { db }: Contexte) =>
      db.foodTrucks.find((f) => f.nom === nom) ?? null,

    plats: (_: unknown, { categorie, sansAllergenes }: { categorie?: Categorie; sansAllergenes?: Allergene[] }, { db }: Contexte) =>
      db.plats
        .filter((p) => !categorie || p.categorie === categorie)
        .filter((p) => !sansAllergenes || !p.allergenes.some((a) => sansAllergenes.includes(a))),

    commande: (_: unknown, { id }: { id: string }, { db }: Contexte) =>
      db.commandes.find((c) => c.id === id) ?? null,
  },

  Mutation: {
    passerCommande: (_: unknown, { input }: { input: PasserCommandeInput }, { db }: Contexte): Commande => {
      const foodTruck = trouverFoodTruck(db, input.foodTruckId);
      if (!foodTruck.ouvert) throw erreur("BUSINESS_RULE", `${foodTruck.nom} est fermé`);
      if (input.prenomClient.trim() === "") throw erreur("VALIDATION", "Le prénom du client est obligatoire");
      if (input.lignes.length === 0) throw erreur("VALIDATION", "Une commande contient au moins un plat");

      for (const ligne of input.lignes) {
        if (ligne.quantite < 1) throw erreur("VALIDATION", "La quantité doit être d'au moins 1");
        const plat = trouverPlat(db, ligne.platId);
        if (plat.foodTruckId !== foodTruck.id) {
          throw erreur("BUSINESS_RULE", `${plat.nom} n'est pas à la carte de ${foodTruck.nom}`);
        }
      }

      const commande: Commande = {
        id: `CMD_${String(db.prochainNumeroCommande++).padStart(3, "0")}`,
        prenomClient: input.prenomClient,
        statut: "EN_PREPARATION",
        lignes: input.lignes,
        foodTruckId: foodTruck.id,
      };
      db.commandes.push(commande);
      return commande;
    },

    marquerCommandePrete: (_: unknown, { id }: { id: string }, { db }: Contexte): Commande => {
      const commande = trouverCommande(db, id);
      if (commande.statut !== "EN_PREPARATION") {
        throw erreur("BUSINESS_RULE", `La commande ${id} n'est pas en préparation (statut : ${commande.statut})`);
      }
      commande.statut = "PRETE";
      return commande;
    },

    fermerFoodTruck: (_: unknown, { id }: { id: string }, { db }: Contexte): FoodTruck => {
      const foodTruck = trouverFoodTruck(db, id);
      foodTruck.ouvert = false;
      return foodTruck;
    },
  },

  // --- Champs qui ne sont pas stockés tels quels : relations et montants ---

  FoodTruck: {
    plats: (foodTruck: FoodTruck, _: unknown, { db }: Contexte) =>
      db.plats.filter((p) => p.foodTruckId === foodTruck.id),

    commandes: (foodTruck: FoodTruck, { statut }: { statut?: StatutCommande }, { db }: Contexte) =>
      db.commandes.filter((c) => c.foodTruckId === foodTruck.id && (!statut || c.statut === statut)),
  },

  Plat: {
    foodTruck: (plat: Plat, _: unknown, { db }: Contexte) => trouverFoodTruck(db, plat.foodTruckId),
  },

  Commande: {
    foodTruck: (commande: Commande, _: unknown, { db }: Contexte) => trouverFoodTruck(db, commande.foodTruckId),

    totalCentimes: (commande: Commande, _: unknown, { db }: Contexte) =>
      commande.lignes.reduce((total, ligne) => total + sousTotalCentimes(db, ligne), 0),
  },

  LigneCommande: {
    plat: (ligne: LigneCommande, _: unknown, { db }: Contexte) => trouverPlat(db, ligne.platId),

    sousTotalCentimes: (ligne: LigneCommande, _: unknown, { db }: Contexte) => sousTotalCentimes(db, ligne),
  },
};

// Ce que le mock garde en mémoire, calqué sur contracts/schema.graphql.
// Les relations (plat.foodTruck…) et les montants calculés (sousTotalCentimes,
// totalCentimes) ne sont pas stockés : les resolvers les calculent.

export type Categorie = "SUCRE" | "SALE";

export type Allergene = "GLUTEN" | "LAIT" | "OEUF" | "FRUITS_A_COQUE" | "ARACHIDE" | "SOJA";

export type StatutCommande = "EN_PREPARATION" | "PRETE" | "SERVIE";

export type FoodTruck = {
  id: string;
  nom: string;
  emplacement: string | null;
  ouvert: boolean;
};

export type Plat = {
  id: string;
  nom: string;
  prixCentimes: number;
  categorie: Categorie;
  allergenes: Allergene[];
  noteMoyenne: number | null;
  foodTruckId: string;
};

export type LigneCommande = {
  platId: string;
  quantite: number;
};

export type Commande = {
  id: string;
  prenomClient: string;
  statut: StatutCommande;
  lignes: LigneCommande[];
  foodTruckId: string;
};

/** La « base de données » du mock : de simples tableaux en mémoire. */
export type Db = {
  foodTrucks: FoodTruck[];
  plats: Plat[];
  commandes: Commande[];
  /** Numéro de la prochaine commande créée (CMD_043, CMD_044…) */
  prochainNumeroCommande: number;
};

/** Le contexte GraphQL reçu par chaque resolver. */
export type Contexte = {
  db: Db;
};

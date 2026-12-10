import { readFileSync } from "node:fs";
import { createSchema, createYoga } from "graphql-yoga";
import { creerDonnees } from "./data.ts";
import { resolvers } from "./resolvers.ts";
import type { Contexte } from "./types.ts";

// Le contrat est lu directement dans contracts/ : le mock n'en garde aucune copie.
const typeDefs = readFileSync(new URL("../contracts/schema.graphql", import.meta.url), "utf8");

// Les 9 opérations de démo, pré-remplies dans GraphiQL.
const operationsDeDemo = readFileSync(new URL("./operations.graphql", import.meta.url), "utf8");

/**
 * Crée le serveur GraphQL du mock, avec des données de démo neuves.
 * `logs` : affiche une ligne par requête reçue (désactivé dans les tests).
 */
export function creerApp({ logs = true } = {}) {
  const contexte: Contexte = { db: creerDonnees() };

  return createYoga({
    schema: createSchema<Contexte>({ typeDefs, resolvers }),
    context: contexte,
    logging: logs,
    graphiql: { title: "Crêpe Battle · mock GraphQL", defaultQuery: operationsDeDemo },
  });
}

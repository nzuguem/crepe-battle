import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { creerApp } from "./app.ts";

// Chaque test appelle le mock comme le ferait un client HTTP,
// sans ouvrir de port, et sur des données de démo neuves.

const operationsDeDemo = readFileSync(new URL("./operations.graphql", import.meta.url), "utf8");

type App = ReturnType<typeof creerApp>;

const nouvelleApp = () => creerApp({ logs: false });

async function executer(app: App, query: string, operationName?: string) {
  const reponse = await app.fetch("http://mock/graphql", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query, operationName }),
  });
  return reponse.json();
}

/** Exécute une des 9 opérations de operations.graphql et retourne ses données. */
async function demo(operationName: string) {
  const { data, errors } = await executer(nouvelleApp(), operationsDeDemo, operationName);
  assert.equal(errors, undefined);
  return data;
}

// --- Les 9 opérations de l'énoncé ---

test("Query 1 : nom et emplacement de Ty Billig", async () => {
  const data = await demo("Query1_TyBillig");
  assert.deepEqual(data.foodTruck, { nom: "Ty Billig", emplacement: "Quai A3" });
});

test("Query 2 : plats salés", async () => {
  const data = await demo("Query2_PlatsSales");
  assert.ok(data.plats.length > 0);
  assert.ok(data.plats.some((p: { nom: string }) => p.nom === "Galette complète"));
  assert.ok(data.plats.every((p: { nom: string }) => p.nom.startsWith("Galette")));
});

test("Query 3 : détail de CMD_042", async () => {
  const data = await demo("Query3_DetailCommande");
  assert.equal(data.commande.prenomClient, "Maël");
  assert.equal(data.commande.statut, "EN_PREPARATION");
  assert.equal(data.commande.foodTruck.nom, "Ty Billig");
  assert.equal(data.commande.lignes.length, 2);
});

test("Query 4 : plats sans gluten, avec leur food truck", async () => {
  const data = await demo("Query4_PlatsSansGluten");
  assert.ok(data.plats.length > 0);
  assert.ok(data.plats.every((p: { nom: string }) => !p.nom.startsWith("Crêpe")));
  assert.deepEqual(data.plats[0].foodTruck, { nom: "Ty Billig", emplacement: "Quai A3" });
});

test("Query 5 : plats et commandes en préparation de Gwiniz Du Express", async () => {
  const data = await demo("Query5_GwinizDuExpress");
  assert.equal(data.foodTruck.plats.length, 4);
  assert.deepEqual(
    data.foodTruck.commandes.map((c: { id: string }) => c.id),
    ["CMD_040", "CMD_041"],
  );
});

test("Query 6 : ticket de caisse de CMD_042", async () => {
  const data = await demo("Query6_Ticket");
  assert.deepEqual(
    data.commande.lignes.map((l: { sousTotalCentimes: number }) => l.sousTotalCentimes),
    [1900, 550],
  );
  assert.equal(data.commande.totalCentimes, 2450);
});

test("Mutation 1 : Maël commande chez Ty Billig", async () => {
  const data = await demo("Mutation1_MaelCommande");
  assert.deepEqual(data.passerCommande, { id: "CMD_043", statut: "EN_PREPARATION", totalCentimes: 2450 });
});

test("Mutation 2 : CMD_042 est prête", async () => {
  const data = await demo("Mutation2_CommandePrete");
  assert.deepEqual(data.marquerCommandePrete, { id: "CMD_042", statut: "PRETE" });
});

test("Mutation 3 : Ty Billig ferme, avec les clients à prévenir", async () => {
  const data = await demo("Mutation3_FermerTyBillig");
  assert.equal(data.fermerFoodTruck.ouvert, false);
  assert.deepEqual(
    data.fermerFoodTruck.commandes.map((c: { prenomClient: string }) => c.prenomClient),
    ["Yann", "Maël"],
  );
});

// --- L'état est gardé en mémoire ---

test("une commande passée est ensuite lisible", async () => {
  const app = nouvelleApp();

  await executer(app, `mutation { passerCommande(input: { foodTruckId: "FT_02", prenomClient: "Loïc", lignes: [{ platId: "PLAT_05" }] }) { id } }`);
  const { data } = await executer(app, `{ commande(id: "CMD_043") { prenomClient lignes { quantite } } }`);

  assert.deepEqual(data.commande, { prenomClient: "Loïc", lignes: [{ quantite: 1 }] });
});

// --- Les erreurs ont un code dans extensions.code ---

async function codeErreur(query: string) {
  const { errors } = await executer(nouvelleApp(), query);
  return errors?.[0]?.extensions?.code;
}

test("erreur NOT_FOUND : food truck inconnu", async () => {
  const code = await codeErreur(`mutation { fermerFoodTruck(id: "FT_99") { id } }`);
  assert.equal(code, "NOT_FOUND");
});

test("erreur BUSINESS_RULE : commander chez un food truck fermé", async () => {
  const code = await codeErreur(
    `mutation { passerCommande(input: { foodTruckId: "FT_03", prenomClient: "Maël", lignes: [{ platId: "PLAT_01" }] }) { id } }`,
  );
  assert.equal(code, "BUSINESS_RULE");
});

test("erreur BUSINESS_RULE : plat d'un autre food truck", async () => {
  const code = await codeErreur(
    `mutation { passerCommande(input: { foodTruckId: "FT_01", prenomClient: "Maël", lignes: [{ platId: "PLAT_04" }] }) { id } }`,
  );
  assert.equal(code, "BUSINESS_RULE");
});

test("erreur VALIDATION : quantité nulle", async () => {
  const code = await codeErreur(
    `mutation { passerCommande(input: { foodTruckId: "FT_01", prenomClient: "Maël", lignes: [{ platId: "PLAT_01", quantite: 0 }] }) { id } }`,
  );
  assert.equal(code, "VALIDATION");
});

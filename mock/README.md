# 🎭 Mock : l'API GraphQL de démo

> Team **Ops** · label `ops`

## Rôle

Un faux serveur GraphQL qui respecte [`contracts/schema.graphql`](../contracts/schema.graphql) et répond avec des **données de démo** (Ty Billig, Gwiniz Du Express, CMD_042…). Le Frontend et le serveur MCP développent contre lui en attendant l'API réelle ([`api/`](../api/)), puis on le remplace pendant l'Intégration.

- Il sert le schéma **directement depuis `contracts/`**, sans copie : il expose toujours le contrat à jour.
- Les mutations **modifient les données en mémoire** : une commande passée peut être relue, marquée prête… jusqu'au redémarrage du mock, qui repart des données de démo.
- Les 9 opérations de démonstration de l'énoncé fonctionnent (voir [`operations.graphql`](operations.graphql)).

## Avec qui il parle

| Flèche de l'architecture | Contrat à respecter |
| --- | --- |
| Vues métier → mock GraphQL (en attendant l'API) | `contracts/schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |
| Serveur MCP → mock GraphQL (en attendant l'API) | `contracts/schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |

## 🚀 Lancer le mock

Prérequis : [mise](https://mise.jdx.dev/getting-started.html) (il installe la bonne version de Node pour toi).

Depuis la racine du dépôt :

```bash
mise //mock:start
```

La première fois, mise installe Node 24 puis les dépendances du mock. Le mock affiche `🥞 Mock GraphQL prêt : http://localhost:4000/graphql`. Arrête-le avec `Ctrl + C`.

<details>
<summary>Sans mise</summary>

Avec Node.js 24 ou plus :

```bash
cd mock
npm install
npm start
```

</details>

<details>
<summary>Avec Docker</summary>

Depuis la racine du dépôt (le build a besoin de `contracts/schema.graphql`) :

```bash
docker compose up mock
```

L'image est décrite dans [`Dockerfile`](Dockerfile) et le service dans le [`compose.yml`](../compose.yml) racine. Arrête-le avec `Ctrl + C` ou `docker compose down`.

</details>

Le port par défaut est `4000`. Pour en changer : `PORT=4001 mise //mock:start` (pense alors à adapter `GRAPHQL_URL`).

## 🧪 Utiliser le mock

### Dans le navigateur (GraphiQL)

Ouvre <http://localhost:4000/graphql> : l'éditeur GraphiQL est pré-rempli avec les **9 opérations de l'énoncé**. Clique sur ▶ et choisis l'opération à exécuter. L'onglet *Docs* (icône 📖) décrit tout le schéma.

### Depuis ta brique : `GRAPHQL_URL`

Le Frontend et le serveur MCP lisent l'URL de l'API dans la variable d'environnement `GRAPHQL_URL`. Le [`mise.toml`](../mise.toml) racine la définit pour toi dès que tu es dans le dépôt :

```text
GRAPHQL_URL=http://localhost:4000/graphql
```

Pendant l'Intégration, il suffira de changer cette URL pour viser l'API réelle.

### En ligne de commande

```bash
curl -s "$GRAPHQL_URL" -H 'content-type: application/json' -d '{"query": "{ foodTruck(nom: \"Ty Billig\") { nom emplacement } }"}'
```

Réponse :

```json
{"data":{"foodTruck":{"nom":"Ty Billig","emplacement":"Quai A3"}}}
```

## 🥞 Les données de démo

Elles sont toutes dans [`data.ts`](data.ts). Les prix sont en **centimes** (950 = 9,50 €). Les galettes (sarrasin) sont sans gluten, les crêpes (froment) en contiennent.

**Food trucks**

| id | nom | emplacement | ouvert |
| --- | --- | --- | --- |
| FT_01 | Ty Billig | Quai A3 | oui |
| FT_02 | Gwiniz Du Express | Quai B1 | oui |
| FT_03 | Krampouezh Breizh | *aucun* (`null`) | non, carte vide |

**Plats**

| id | food truck | nom | prix | catégorie | allergènes | note |
| --- | --- | --- | --- | --- | --- | --- |
| PLAT_01 | Ty Billig | Galette complète | 950 | SALE | OEUF, LAIT | 4.6 |
| PLAT_02 | Ty Billig | Galette-saucisse | 700 | SALE | *aucun* | 4.2 |
| PLAT_03 | Ty Billig | Galette chèvre-miel-noix | 1050 | SALE | LAIT, FRUITS_A_COQUE | *pas notée* |
| PLAT_07 | Ty Billig | Crêpe caramel beurre salé | 550 | SUCRE | GLUTEN, LAIT, OEUF | 4.8 |
| PLAT_04 | Gwiniz Du Express | Galette forestière | 1000 | SALE | LAIT, OEUF | 4.1 |
| PLAT_05 | Gwiniz Du Express | Crêpe chocolat-banane | 500 | SUCRE | GLUTEN, LAIT, OEUF | 4.3 |
| PLAT_06 | Gwiniz Du Express | Crêpe noisette | 600 | SUCRE | GLUTEN, LAIT, OEUF, FRUITS_A_COQUE, SOJA | *pas notée* |
| PLAT_08 | Gwiniz Du Express | Crêpe sucre-beurre | 350 | SUCRE | GLUTEN, LAIT, OEUF | 3.9 |

**Commandes**

| id | food truck | client | statut | contenu |
| --- | --- | --- | --- | --- |
| CMD_038 | Ty Billig | Yann | EN_PREPARATION | 1 × PLAT_03 |
| CMD_039 | Ty Billig | Gaëlle | SERVIE | 2 × PLAT_02 |
| CMD_042 | Ty Billig | Maël | EN_PREPARATION | 2 × PLAT_01, 1 × PLAT_07 (total 2450) |
| CMD_040 | Gwiniz Du Express | Nolwenn | EN_PREPARATION | 1 × PLAT_04, 1 × PLAT_08 |
| CMD_041 | Gwiniz Du Express | Erwan | EN_PREPARATION | 2 × PLAT_05 |

Les nouvelles commandes reçoivent les numéros suivants : `CMD_043`, `CMD_044`…

## ⚠️ Les erreurs

Comme l'API réelle ([#51](https://github.com/nzuguem/crepe-battle/issues/51)), le mock renvoie un code dans `errors[].extensions.code` : ton code réagit au code, pas au texte du message.

| Code | Quand |
| --- | --- |
| `NOT_FOUND` | food truck, plat ou commande inconnu (mutations) |
| `VALIDATION` | prénom vide, commande sans plat, quantité inférieure à 1 |
| `BUSINESS_RULE` | commander chez un food truck fermé, commander un plat d'un autre food truck, marquer prête une commande qui n'est pas en préparation |

Les queries `foodTruck` et `commande` renvoient simplement `null` si rien ne correspond.

Exemple (extrait) : commander chez FT_03, qui est fermé.

```json
{
  "errors": [
    {
      "message": "Krampouezh Breizh est fermé",
      "extensions": { "code": "BUSINESS_RULE" }
    }
  ],
  "data": null
}
```

## 🛠️ Maintenir le mock

*Pour la team Ops, ou si tu veux proposer une évolution.*

| Fichier | Contenu |
| --- | --- |
| [`server.ts`](server.ts) | Démarre le serveur HTTP sur `PORT` |
| [`app.ts`](app.ts) | Charge le schéma de `contracts/` et branche les resolvers ([GraphQL Yoga](https://the-guild.dev/graphql/yoga-server)) |
| [`resolvers.ts`](resolvers.ts) | Ce que renvoie chaque champ, et les règles des mutations |
| [`data.ts`](data.ts) | Les données de démo |
| [`types.ts`](types.ts) | Les types TypeScript des données |
| [`operations.graphql`](operations.graphql) | Les 9 opérations de l'énoncé |
| [`app.test.ts`](app.test.ts) | Les tests : chaque opération de démo et chaque type d'erreur |

Le code est en TypeScript, exécuté **directement par Node** (sans compilation). Dans `mock/` :

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lance le mock et le relance à chaque modification d'un `.ts` |
| `npm test` | Vérifie les 9 opérations de démo et les erreurs |
| `npm run typecheck` | Vérifie les types TypeScript |

Le contrat change ? Redémarre le mock : il relit `contracts/schema.graphql` au démarrage. Ajoute les resolvers des nouveaux champs dans `resolvers.ts`, et mets le mock à jour **dans la même PR** que le contrat (voir [`contracts/README.md`](../contracts/README.md)).

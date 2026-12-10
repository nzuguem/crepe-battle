# 🤝 Contrats entre teams

> Les **3 teams** · label `contrat`

## Rôle

Ce dossier est la **source de vérité** des interfaces entre les briques. Chaque contrat existe à **un seul endroit** : ici. Aucune brique n'en garde une copie ; elles lisent ces fichiers.

| Fichier | Contrat | Produit par | Utilisé par |
| --- | --- | --- | --- |
| [`schema.graphql`](schema.graphql) | Schéma GraphQL de l'API ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) | Backend (API réelle), Ops (mock) | Frontend (vues métier), AI (serveur MCP) |
| `errors.md` | Codes d'erreur GraphQL `extensions.code` ([#51](https://github.com/nzuguem/crepe-battle/issues/51)) | Backend | Frontend, AI |
| `chatbot-api.md` | Widget ↔ backend chatbot : REST + SSE ou WebSocket ([#17](https://github.com/nzuguem/crepe-battle/issues/17)) | AI | Frontend |
| `mcp-tools.md` | Catalogue des tools MCP ([#18](https://github.com/nzuguem/crepe-battle/issues/18)) | AI | Backend chatbot, Claude Desktop |

Les fichiers sans lien n'existent pas encore : ils arrivent avec leur issue.

## `schema.graphql`

L'API est construite **schema-first** à partir de ce fichier :

- l'API réelle le **charge** directement, sans le copier ([#27](https://github.com/nzuguem/crepe-battle/issues/27)) ;
- le [mock GraphQL](../mock/) le sert pendant le développement ([#8](https://github.com/nzuguem/crepe-battle/issues/8)) ;
- la CI vérifiera que le schéma exposé par l'API est **identique** à ce fichier ([#81](https://github.com/nzuguem/crepe-battle/issues/81)).

Il décrit les 6 opérations de l'énoncé : les queries `foodTruck`, `plats` et `commande`, et les mutations `passerCommande`, `marquerCommandePrete` et `fermerFoodTruck`. Les montants sont en **centimes** (`Int`), jamais en `Float`.

## ✏️ Modifier un contrat

Les autres teams développent contre ces fichiers : un changement ici peut casser leur brique. Donc **toute modification de `contracts/` passe par une PR** :

1. **Ouvre une PR vers `develop`** qui ne touche que le contrat (et, si besoin, le mock).
2. **Ajoute le label `contrat`** à la PR.
3. **Décris l'impact** dans la PR : ce qui est ajouté, renommé ou supprimé, et si c'est un changement **cassant** (*breaking change* : champ supprimé ou renommé, argument devenu obligatoire, type changé…).
4. **Fais relire par les 3 teams.** [`CODEOWNERS`](../.github/CODEOWNERS) demande automatiquement leur review sur `contracts/`.
5. **Préviens les teams** concernées avant de merger un changement cassant, pour qu'elles adaptent leur code.

Pas de modification directe sur `develop` ou `main`, même pour une faute de frappe dans une description.

# 🖥️ Frontend : SPA Crêpe Battle

> Team **Frontend** · label `team:frontend`

## Rôle

L'interface web de Crêpe Battle, en deux parties :

- **Vues métier** : la carte filtrable, la fiche d'un food truck, le panier et la commande, le suivi et le ticket, le comptoir du food truck.
- **Widget chatbot** : la fenêtre de discussion avec l'assistant. Elle affiche les réponses en streaming et demande **Oui / Non** avant toute action qui modifie des données.

## Avec qui elle parle

| Flèche de l'architecture | Contrat à respecter |
| --- | --- |
| Vues métier → API GraphQL | `contracts/schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |
| Widget chatbot → Backend chatbot (REST + SSE ou WebSocket) | `contracts/chatbot-api.md` ([#17](https://github.com/nzuguem/crepe-battle/issues/17)) |

Pendant le développement, les vues métier appellent le **mock GraphQL** ([#8](https://github.com/nzuguem/crepe-battle/issues/8)) au lieu de l'API réelle.

## Technologies

*À choisir* pendant le Cadrage :

- [#11](https://github.com/nzuguem/crepe-battle/issues/11) ADR : framework de la SPA
- [#12](https://github.com/nzuguem/crepe-battle/issues/12) ADR : client GraphQL et gestion d'état

## Lancer la brique

*À compléter pendant les Fondations* ([#20](https://github.com/nzuguem/crepe-battle/issues/20), [#21](https://github.com/nzuguem/crepe-battle/issues/21), [#22](https://github.com/nzuguem/crepe-battle/issues/22)) : la commande de lancement et les variables d'environnement (URL du GraphQL, URL du backend chatbot).

# 🗄️ API : serveur GraphQL et base de données

> Team **Backend** · label `team:backend`

## Rôle

L'API GraphQL **réelle** de Crêpe Battle : les food trucks, les plats, les commandes, et les règles métier (passer une commande, la marquer prête, fermer un food truck et savoir quels clients prévenir). Les données sont stockées dans une base de données.

## Avec qui elle parle

| Flèche de l'architecture | Contrat à respecter |
| --- | --- |
| Vues métier → API GraphQL | `contracts/schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |
| Serveur MCP → API GraphQL | `contracts/schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |
| API GraphQL → Base de données | ADR [#14](https://github.com/nzuguem/crepe-battle/issues/14) |

Le schéma exposé doit être **identique** à `contracts/schema.graphql` : les autres teams développent contre ce contrat, via le mock ([#8](https://github.com/nzuguem/crepe-battle/issues/8)), avant que l'API soit prête.

## Technologies

*À choisir* pendant le Cadrage :

- [#13](https://github.com/nzuguem/crepe-battle/issues/13) ADR : framework du serveur GraphQL
- [#14](https://github.com/nzuguem/crepe-battle/issues/14) ADR : base de données et outil de migration

## Lancer la brique

*À compléter pendant les Fondations* ([#26](https://github.com/nzuguem/crepe-battle/issues/26), [#27](https://github.com/nzuguem/crepe-battle/issues/27), [#28](https://github.com/nzuguem/crepe-battle/issues/28)) : la commande de lancement, la base locale, les migrations et le seed.

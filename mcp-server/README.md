# 🧰 Serveur MCP : les tools de Crêpe Battle

> Team **AI** · label `team:ai`

## Rôle

Le serveur [MCP](https://modelcontextprotocol.io/) expose aux agents (le backend chatbot et Claude Desktop) des **tools** comme `rechercher_plats` ou `consulter_food_truck` (catalogue complet dans `contracts/mcp-tools.md`). Chaque tool appelle une opération de l'API GraphQL. Les tools d'**écriture** sont signalés comme tels, pour que l'agent demande une confirmation avant de les appeler.

## Transport : Streamable HTTP

Ce choix est **fixé** dès le départ et ne passe pas par un ADR : le serveur utilise le transport **[Streamable HTTP](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports#streamable-http)**.

- Un seul endpoint HTTP (par exemple `/mcp`), partagé par tous les clients.
- Le même serveur sert le **backend chatbot** et **Claude Desktop**.
- Ni `stdio`, ni l'ancien transport « HTTP + SSE ».

## Avec qui il parle

| Flèche de l'architecture | Contrat à respecter |
| --- | --- |
| Backend chatbot → Serveur MCP (**MCP Streamable HTTP**) | `contracts/mcp-tools.md` ([#18](https://github.com/nzuguem/crepe-battle/issues/18)) |
| Claude Desktop → Serveur MCP (**MCP Streamable HTTP**) | `contracts/mcp-tools.md` ([#18](https://github.com/nzuguem/crepe-battle/issues/18)) |
| Serveur MCP → API GraphQL | `contracts/schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |

Pendant le développement, le serveur MCP appelle le **mock GraphQL** ([#8](https://github.com/nzuguem/crepe-battle/issues/8)). Son URL est lue dans la variable d'environnement `GRAPHQL_URL`.

## Technologies

*À choisir* pendant le Cadrage :

- [#16](https://github.com/nzuguem/crepe-battle/issues/16) ADR : SDK MCP (le transport Streamable HTTP est une contrainte, pas une option)

## Lancer la brique

*À compléter pendant les Fondations* ([#23](https://github.com/nzuguem/crepe-battle/issues/23)) : la commande de lancement, l'URL de l'endpoint MCP, et le test avec [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector).

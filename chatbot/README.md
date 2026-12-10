# 💬 Chatbot : backend de l'agent

> Team **AI** · label `team:ai`

## Rôle

Le backend qui répond au widget chatbot. Il reçoit le message de l'utilisateur, fait raisonner le **LLM**, appelle les **tools MCP** dont il a besoin et renvoie la réponse en streaming (SSE ou WebSocket : le choix se fait dans le contrat [#17](https://github.com/nzuguem/crepe-battle/issues/17)). Avant tout tool d'écriture (commander, marquer prête, fermer), il demande une **confirmation** à l'utilisateur.

## Avec qui il parle

| Flèche de l'architecture | Contrat à respecter |
| --- | --- |
| Widget chatbot → Backend chatbot (REST + SSE ou WebSocket) | `contracts/chatbot-api.md` ([#17](https://github.com/nzuguem/crepe-battle/issues/17)) |
| Backend chatbot → Serveur MCP (**MCP Streamable HTTP**) | `contracts/mcp-tools.md` ([#18](https://github.com/nzuguem/crepe-battle/issues/18)) |
| Backend chatbot → LLM | ADR [#15](https://github.com/nzuguem/crepe-battle/issues/15) |

Le client MCP se connecte au serveur MCP en **Streamable HTTP**, avec l'URL du serveur lue depuis l'environnement.

## Technologies

*À choisir* pendant le Cadrage :

- [#15](https://github.com/nzuguem/crepe-battle/issues/15) ADR : fournisseur LLM et framework d'agent
- [#16](https://github.com/nzuguem/crepe-battle/issues/16) ADR : SDK MCP (le transport est déjà fixé : Streamable HTTP)

## Lancer la brique

*À compléter pendant les Fondations* ([#24](https://github.com/nzuguem/crepe-battle/issues/24), [#25](https://github.com/nzuguem/crepe-battle/issues/25)) : la commande de lancement et les variables d'environnement. La clé d'API du LLM va dans `.env`, jamais dans le dépôt : versionne seulement un `.env.example`.

# AGENTS.md : chatbot/

Conventions générales : [`../AGENTS.md`](../AGENTS.md). Détails : [`README.md`](README.md).

Backend de l'agent : appelle le LLM et les tools MCP, répond au widget. La clé d'API du LLM va dans `.env` (jamais versionné ; seulement `.env.example`).

## Contrats

- `../contracts/chatbot-api.md` (widget → chatbot)
- `../contracts/mcp-tools.md` (chatbot → serveur MCP, transport **Streamable HTTP**)

## Technologies et commandes

*À compléter* : ADR [#15](https://github.com/nzuguem/crepe-battle/issues/15), [#16](https://github.com/nzuguem/crepe-battle/issues/16) ; Fondations [#24](https://github.com/nzuguem/crepe-battle/issues/24), [#25](https://github.com/nzuguem/crepe-battle/issues/25).

Tant que l'ADR n'est pas mergé, **ne choisis pas** la techno à sa place. Une fois la brique initialisée, complète cette section (commandes de lancement, tests, variables d'environnement) avec les tasks du `mise.toml` de la brique.

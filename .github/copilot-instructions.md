# Instructions pour GitHub Copilot

Les conventions du dépôt sont dans [`AGENTS.md`](../AGENTS.md) (racine) et dans l'`AGENTS.md` de chaque brique : lis-les avant toute modification.

Rappel des règles critiques :

- Les PR visent `develop` (jamais de push direct sur `develop` ou `main`), une PR = une sub-issue.
- Commits en français, style Conventional Commits (`feat:`, `fix:`, `docs:`…), avec `Closes #N`.
- Ne modifie pas `contracts/` sans demande explicite : PR dédiée, label `contrat`, review des 3 teams.
- Aucun secret ni fichier `.env` dans le dépôt.
- Les commandes passent par `mise` : `mise tasks --all`, `mise //<brique>:<task>`.

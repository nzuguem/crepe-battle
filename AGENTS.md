# AGENTS.md : Crêpe Battle

Source unique des conventions du dépôt pour les agents de code (Claude Code, GitHub Copilot, Codex). Chaque brique a aussi son `AGENTS.md` (commandes propres). Détails du projet : [`README.md`](README.md). Skills, agents et hooks partagés : [`docs/agents.md`](docs/agents.md).

## Projet

Monorepo de l'application Crêpe Battle (festival de food trucks), partagé entre 3 teams (Frontend, Backend, AI) et Ops. Architecture et parcours : [`README.md`](README.md).

## Structure

| Dossier | Brique | Team | Label |
| --- | --- | --- | --- |
| `frontend/` | SPA : vues métier + widget chatbot | Frontend | `team:frontend` |
| `chatbot/` | Backend chatbot : agent LLM + client MCP | AI | `team:ai` |
| `mcp-server/` | Serveur MCP (Streamable HTTP) → GraphQL | AI | `team:ai` |
| `api/` | API GraphQL + base de données | Backend | `team:backend` |
| `mock/` | Mock de l'API GraphQL (en attendant l'API) | Ops | `ops` |
| `contracts/` | Contrats entre teams | les 3 teams | `contrat` |
| `docs/adr/` | Décisions d'architecture | chaque team | `type:adr` |
| `.github/` | Templates, CODEOWNERS, CI | Ops | `ops` |

Travaille dans **une seule brique** à la fois, et lis son `AGENTS.md` avant de modifier quoi que ce soit.

## Outils et commandes (mise)

- `mise install` : installe les outils (Node 24).
- `mise tasks --all` : liste les tasks de toutes les briques.
- `mise //<brique>:<task>` depuis la racine, ex. `mise //mock:start`.
- Chaque brique déclare ses tasks dans son `mise.toml` ; une nouvelle brique s'ajoute à `[monorepo].config_roots` du `mise.toml` racine.
- `GRAPHQL_URL` (défini dans `mise.toml`) vise le mock : `http://localhost:4000/graphql`.
- Docker : `docker compose up [service]` avec le `compose.yml` racine.

## Contrats (`contracts/`)

- Source de vérité des interfaces entre briques : **ne copie jamais un contrat dans une brique**, lis-le depuis `contracts/`.
- **Ne modifie pas `contracts/` sans demande explicite.** Toute modification passe par une PR dédiée vers `develop`, label `contrat`, review des 3 teams, impact décrit (changement cassant ou non).
- Mets le mock à jour dans la **même PR** que le schéma.

## Branches, commits, PR

- Une sub-issue = une branche (créée depuis l'issue) = une PR. Pas de push direct sur `develop` ni `main`.
- La PR vise **`develop`** et suit [`.github/pull_request_template.md`](.github/pull_request_template.md) ; `Closes #N` ferme l'issue.
- Commits en **français**, style Conventional Commits : `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`. Titre court, corps en liste, `Closes #N` ou `Refs #N`.
- [`.github/CODEOWNERS`](.github/CODEOWNERS) demande automatiquement les relecteurs (`contracts/`, `.github/`, `mock/`).

## Règles

- Les technos de `frontend/`, `api/`, `chatbot/`, `mcp-server/` sont **à choisir** par ADR ([`docs/adr/`](docs/adr/), modèle `0000-modele.md`) : n'en impose pas une avant l'ADR.
- Aucun secret ni fichier `.env` versionné (seulement `.env.example`). Aucune conf locale d'agent versionnée (`.claude/settings.local.json`, `.claude/worktrees/`).
- Mets à jour le `README.md` de la brique si son lancement ou sa configuration change.

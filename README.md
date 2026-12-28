# 🥞 Crêpe Battle

> *Humains et agents à la même table.*

Crêpe Battle est l'application d'un festival de food trucks bretons. Les **festivaliers** consultent la carte, commandent et suivent leur commande. Les **food trucks** gèrent leur comptoir.

Tout se fait de deux façons, au choix :

- dans l'**interface web**, avec des vues classiques ;
- en **discutant avec un agent** : le chatbot intégré à l'interface, ou Claude Desktop. Cet agent appelle les **mêmes opérations GraphQL** grâce à des tools [MCP](https://modelcontextprotocol.io/), et demande toujours une confirmation avant de modifier quelque chose.

## 🎬 Les 3 parcours

| Parcours | En tant que… | Je peux… |
| --- | --- | --- |
| 🥞 [Découvrir la carte](https://github.com/nzuguem/crepe-battle/issues/29) | festivalier | consulter les plats (sucré / salé, sans tel allergène) et la fiche d'un food truck |
| 🧾 [Commander et suivre](https://github.com/nzuguem/crepe-battle/issues/40) | festivalier | passer une commande, suivre son statut, afficher mon ticket |
| 🔥 [Gérer le comptoir](https://github.com/nzuguem/crepe-battle/issues/53) | food truck | voir les commandes en préparation, les marquer prêtes, fermer et savoir quels clients prévenir |

## 🏗️ Architecture

```mermaid
flowchart LR
  user(["👤 Festivalier / Food truck"])
  claude(["🤖 Claude Desktop"])
  llm(["🧠 LLM"])

  subgraph front["frontend/ · Team Frontend"]
    vues["Vues métier"]
    widget["Widget chatbot"]
  end

  subgraph ai["Team AI"]
    chatbot["Backend chatbot<br/>chatbot/"]
    mcp["Serveur MCP<br/>mcp-server/"]
  end

  subgraph back["api/ · Team Backend"]
    api["API GraphQL"]
    db[("Base de données")]
  end

  mock["Mock GraphQL<br/>(pendant le développement)"]

  user --> vues
  user --> widget
  vues -- "GraphQL" --> api
  widget -- "REST + SSE ou WebSocket" --> chatbot
  chatbot -- "appel LLM" --> llm
  chatbot -- "MCP Streamable HTTP" --> mcp
  claude -- "MCP Streamable HTTP" --> mcp
  mcp -- "GraphQL" --> api
  api --> db
  vues -.->|"en attendant l'API"| mock
  mcp -.->|"en attendant l'API"| mock
```

Les flèches de ce schéma sont aussi celles du formulaire **🔌 Bug d'intégration** :

| Flèche | Contrat (dans `contracts/`) |
| --- | --- |
| Vues métier → API GraphQL | `schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |
| Widget chatbot → Backend chatbot | `chatbot-api.md` ([#17](https://github.com/nzuguem/crepe-battle/issues/17)) : REST + SSE ou WebSocket, le contrat tranche |
| Backend chatbot → Serveur MCP | `mcp-tools.md` ([#18](https://github.com/nzuguem/crepe-battle/issues/18)), transport **MCP Streamable HTTP** |
| Claude Desktop → Serveur MCP | `mcp-tools.md` ([#18](https://github.com/nzuguem/crepe-battle/issues/18)), transport **MCP Streamable HTTP** |
| Serveur MCP → API GraphQL | `schema.graphql` ([#5](https://github.com/nzuguem/crepe-battle/issues/5)) |

Le **mock GraphQL** ([`mock/`](mock/), [#8](https://github.com/nzuguem/crepe-battle/issues/8)) respecte `contracts/schema.graphql`. Grâce à lui, le Frontend et le serveur MCP avancent sans attendre l'API réelle. On le remplace par l'API pendant l'Intégration.

## 🗂️ Où se trouve quoi

| Dossier | Brique | Team | Label |
| --- | --- | --- | --- |
| [`frontend/`](frontend/) | SPA : vues métier + widget chatbot | Frontend | `team:frontend` |
| [`chatbot/`](chatbot/) | Backend chatbot : agent LLM + client MCP | AI | `team:ai` |
| [`mcp-server/`](mcp-server/) | Serveur MCP : tools → GraphQL, en Streamable HTTP | AI | `team:ai` |
| [`api/`](api/) | API GraphQL + base de données | Backend | `team:backend` |
| [`mock/`](mock/) | Mock de l'API GraphQL, en attendant l'API réelle | Ops | `ops` |
| [`contracts/`](contracts/) | Contrats entre teams : schéma GraphQL, API du chatbot, catalogue des tools MCP | les 3 teams | `contrat` |
| [`docs/adr/`](docs/adr/) | Décisions d'architecture (ADR) | chaque team | `type:adr` |
| [`.github/`](.github/) | Templates d'issue et de PR, puis CI et CODEOWNERS | Ops | `ops` |

```text
crepe-battle/
├── frontend/      🖥️  SPA (vues métier + widget chatbot)
├── chatbot/       💬  backend de l'agent
├── mcp-server/    🧰  serveur MCP (Streamable HTTP)
├── api/           🗄️  API GraphQL + base de données
├── mock/          🎭  mock de l'API GraphQL (données de démo)
├── contracts/     🤝  contrats entre teams : source de vérité
├── docs/adr/      📐  décisions d'architecture
├── .github/       ⚙️  templates, CI
├── AGENTS.md      🤖  conventions pour les agents de code (+ un par brique)
└── mise.toml      🔧  outils (Node…) et tasks de chaque brique
```

Chaque brique a son propre `README.md` : rôle, contrats à respecter, technologies et commande de lancement.

## 📅 Planning

| Milestone | Dates | Livrable |
| --- | --- | --- |
| [🧭 Cadrage](https://github.com/nzuguem/crepe-battle/milestone/2) | 24/02 → 09/03/2027 | Les ADR de chaque team et les contrats entre teams |
| [👋 Fondations](https://github.com/nzuguem/crepe-battle/milestone/3) | 10/03 → 30/03/2027 | Un hello world qui marche pour chaque brique |
| [🥞 Parcours 1 · Découvrir la carte](https://github.com/nzuguem/crepe-battle/milestone/4) | 31/03 → 20/04/2027 | Le parcours de bout en bout contre le mock, et implémenté dans l'API |
| [🧾 Parcours 2 · Commander et suivre](https://github.com/nzuguem/crepe-battle/milestone/5) | 21/04 → 11/05/2027 | Idem |
| [🔥 Parcours 3 · Gérer le comptoir](https://github.com/nzuguem/crepe-battle/milestone/6) | 12/05 → 01/06/2027 | Idem |
| [🔌 Intégration](https://github.com/nzuguem/crepe-battle/milestone/7) | 02/06 → 15/06/2027 | `docker compose up` démarre toutes les briques sur l'API réelle |
| [🎤 Soutenance](https://github.com/nzuguem/crepe-battle/milestone/8) | 16/06 → 25/06/2027 | La soutenance du 25/06/2027 |

## 🤝 Comment contribuer

1. **Prends une sub-issue** dans le milestone en cours et **assigne-toi**. Une sub-issue = un seul dev.
2. **Crée une branche** depuis l'issue (*Development → Create a branch*).
3. **Ouvre une PR** vers `develop` : le [template](.github/pull_request_template.md) te guide, et `Closes #…` ferme l'issue au merge.
4. **Fais relire** ta PR par un membre de ta team.
5. **Tu touches à `contracts/` ?** Ajoute le label `contrat` et demande la review des teams concernées : c'est l'interface dont dépendent les autres.

Tu codes avec un agent (Claude Code, GitHub Copilot, Codex) ? Il lit les conventions du dépôt dans [`AGENTS.md`](AGENTS.md), source unique (skills, agents et hooks : [`docs/agents.md`](docs/agents.md)) ; chaque brique a le sien pour ses commandes.

Un problème ? Utilise les [formulaires d'issue](https://github.com/nzuguem/crepe-battle/issues/new/choose) :

- **🐞 Bug de composant** : une seule brique se comporte mal.
- **🔌 Bug d'intégration** : le bug apparaît quand deux briques réelles se parlent (une flèche du schéma).
- **✅ Tâche** : une nouvelle tâche, à faire par une personne en 2 jours maximum.

## 🚀 Démarrer une brique

Les outils (Node…) et les commandes de lancement passent par [mise](https://mise.jdx.dev/getting-started.html) : le [`mise.toml`](mise.toml) racine fixe les versions, et chaque brique déclare ses tasks dans son propre `mise.toml`. Depuis la racine :

```bash
mise tasks --all
```

Le **mock GraphQL** est déjà disponible ([`mock/README.md`](mock/README.md)) :

```bash
mise //mock:start
```

Ou avec Docker, via le [`compose.yml`](compose.yml) racine :

```bash
docker compose up mock
```

Les autres commandes de lancement arrivent avec le milestone [👋 Fondations](https://github.com/nzuguem/crepe-battle/issues/19). Chaque team les documente dans le README de sa brique :

- [`frontend/README.md`](frontend/README.md)
- [`chatbot/README.md`](chatbot/README.md)
- [`mcp-server/README.md`](mcp-server/README.md)
- [`api/README.md`](api/README.md)

## 📄 Licence

[MIT](LICENSE)

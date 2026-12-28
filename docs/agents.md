# 🤖 Coder avec un agent

Claude Code, GitHub Copilot et Codex lisent les mêmes conventions ([`AGENTS.md`](../AGENTS.md)) et partagent les mêmes skills, agents et hooks. **Tu restes l'auteur** : tu relis chaque ligne et tu sais expliquer ta PR.

## Les bons réflexes

1. **Plan avant code** : demande un plan, relis-le, corrige-le, puis seulement fais coder. Le skill `traiter-issue` le fait pour toi.
2. **Donne-lui un moyen de vérifier** : tests, typecheck, requête sur le mock. Un agent sans vérification devine.
3. **Une session = une tâche** : repars d'une session vide entre deux issues, le contexte reste court et ciblé.
4. **Une brique à la fois**, avec son `AGENTS.md`.
5. **Relis le diff** (`git diff`) avant de commiter. Garde la ligne `Co-Authored-By` des commits : l'usage de l'agent est transparent.
6. **Jamais de secret** dans un prompt, un fichier ou un commit.
7. **Les choix techniques sont les tiens** : l'agent t'aide à comparer (skill `rediger-adr`), il ne tranche pas.

## Skills (`.agents/skills/`)

| Skill | Quand |
| --- | --- |
| `traiter-issue` | Démarrer une issue : explorer, plan validé, code, vérification |
| `ouvrir-pr` | Commiter et ouvrir la PR vers `develop` |
| `modifier-contrat` | Toucher à `contracts/` |
| `rediger-adr` | Écrire un ADR, avec l'agent en coach |

## Agents de relecture (lecture seule)

| Agent | Rôle |
| --- | --- |
| `relecteur-pr` | Relire une PR avec un regard neuf, avant de demander la review humaine |
| `gardien-contrat` | Vérifier qu'une brique respecte `contracts/` |

## Garde-fous (hooks)

- **Contrats** : une édition sous `contracts/` déclenche rappel et confirmation (Claude, Copilot) ou refus (Codex, qui ne sait pas demander).
- **Mock** : après une édition de `mock/**/*.ts`, le typecheck tourne et l'agent voit les erreurs.

## Où vit quoi

| | Source commune | Claude Code | Copilot | Codex |
| --- | --- | --- | --- | --- |
| Conventions | `AGENTS.md` | `CLAUDE.md` | `.github/copilot-instructions.md` | natif |
| Skills | `.agents/skills/` | `.claude/skills` (lien) | natif | natif |
| Agents | `.agents/agents/*.md` | `.claude/agents/` | `.github/agents/` | `.codex/agents/` |
| Hooks | `.agents/hooks/*.sh` | `.claude/settings.json` | `.github/hooks/` | `.codex/hooks.json` |

Modifie la **source commune** ; les fichiers par agent ne font que la brancher. Codex demande d'approuver les hooks du projet avec `/hooks` à la première utilisation.

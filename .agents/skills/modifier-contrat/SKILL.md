---
name: modifier-contrat
description: Checklist avant de modifier un fichier de contracts/ (schema.graphql, mcp-tools.md, chatbot-api.md, errors.md). À utiliser dès qu'une tâche demande de changer un contrat entre teams.
---

# Modifier un contrat

`contracts/` est l'interface dont dépendent les 3 teams. Ne le modifie que si l'étudiant l'a demandé explicitement.

1. **Annonce** le changement et classe-le : ajout compatible, ou **changement cassant** (champ supprimé ou renommé, argument devenu obligatoire, type changé).
2. **Isole** : la PR ne touche que le contrat et, si besoin, le mock. Ne la mélange pas avec une autre tâche.
3. **Mock** : mets à jour `mock/resolvers.ts`, `mock/data.ts`, `mock/operations.graphql` et `mock/app.test.ts` **dans la même PR**, puis lance `npm test` et `npm run typecheck` dans `mock/`.
4. **Doc** : mets à jour `contracts/README.md` si la liste ou le rôle d'un contrat change.
5. **PR** : label `contrat`, impact décrit, review des 3 teams (CODEOWNERS). Pour un changement cassant, l'étudiant prévient les teams concernées **avant** le merge.

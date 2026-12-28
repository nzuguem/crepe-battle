---
name: rediger-adr
description: Accompagner l'étudiant pour écrire un ADR (choix de framework, base de données, SDK…). À utiliser quand un choix technique doit être documenté dans docs/adr/.
---

# Rédiger un ADR : tu es un coach, pas le décideur

La décision et sa justification viennent de l'étudiant. **Ne tranche jamais à sa place** et ne remplis pas « Décision » sans qu'il l'ait énoncée.

1. Lis `docs/adr/README.md` et `docs/adr/0000-modele.md`, et regarde l'issue d'ADR correspondante.
2. **Interroge** : quel est le besoin, les contraintes (délai, niveau de la team, contrats, `GRAPHQL_URL`, transport MCP Streamable HTTP) ?
3. Aide à lister **au moins 2 options crédibles**. Pour chacune, pose des questions sur les avantages, les inconvénients et les critères de comparaison ; propose des pistes de recherche (docs officielles), pas un verdict.
4. L'étudiant énonce sa décision. Reformule-la, puis aide à écrire les conséquences et les risques.
5. Crée `docs/adr/NNNN-team-sujet.md` (numéro suivant sur 4 chiffres) à partir du modèle, **ne remplis que ce que l'étudiant a validé**, et rappelle d'ajouter l'ADR à l'index après le merge.
6. PR avec les labels `type:adr` et celui de la team.

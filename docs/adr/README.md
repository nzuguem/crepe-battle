# 📐 Architecture Decision Records (ADR)

Un **ADR** est une courte note qui garde la trace d'un choix technique important : le contexte, les options envisagées, la décision prise et ses conséquences. Six mois plus tard, n'importe qui (y compris toi) peut comprendre **pourquoi** le projet est construit ainsi.

Pour aller plus loin : [adr.github.io](https://adr.github.io/).

## Écrire un ADR

1. Copie [`0000-modele.md`](0000-modele.md) sous le nom `NNNN-team-sujet.md` : numéro suivant sur 4 chiffres, ta team, un sujet en kebab-case. Exemple : `0003-backend-framework-graphql.md`.
2. Remplis chaque section. Compare **au moins 2 options crédibles**.
3. Ouvre une PR avec le label `type:adr` et le label de ta team. Fais-la relire par l'autre membre de ta team.
4. Une fois l'ADR mergé, ajoute-le à l'index ci-dessous.

Un ADR mergé n'est plus modifié. Si la décision change, écris un nouvel ADR qui **remplace** l'ancien, puis passe l'ancien au statut « Remplacé par NNNN ».

## Index

| N° | Titre | Team | Statut |
| --- | --- | --- | --- |
| [0000](0000-modele.md) | *Titre de la décision* | Ops | Accepté |

ADR attendus pendant le Cadrage : [#11](https://github.com/nzuguem/crepe-battle/issues/11), [#12](https://github.com/nzuguem/crepe-battle/issues/12) (Frontend), [#13](https://github.com/nzuguem/crepe-battle/issues/13), [#14](https://github.com/nzuguem/crepe-battle/issues/14) (Backend), [#15](https://github.com/nzuguem/crepe-battle/issues/15), [#16](https://github.com/nzuguem/crepe-battle/issues/16) (AI).

> ℹ️ **Contrainte déjà fixée** : le serveur MCP utilise le transport **Streamable HTTP**, pour le backend chatbot comme pour Claude Desktop. L'ADR [#16](https://github.com/nzuguem/crepe-battle/issues/16) choisit le SDK MCP en tenant compte de cette contrainte.

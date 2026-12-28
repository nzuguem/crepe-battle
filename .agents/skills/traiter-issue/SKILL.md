---
name: traiter-issue
description: Traiter une issue GitHub du dépôt de bout en bout (explorer, planifier, coder, vérifier). À utiliser quand l'étudiant dit « traite l'issue #N » ou démarre une tâche.
---

# Traiter une issue

L'étudiant reste l'auteur : il valide le plan et relit le code. Ne commite pas ici (voir le skill `ouvrir-pr`).

1. **Lire** : `gh issue view <N>` (objectif, critères d'acceptation, dépendances). Vérifie que la branche courante est celle de l'issue ; sinon, dis-le.
2. **Explorer sans modifier** : lis l'`AGENTS.md` de la brique concernée, son `README.md` et les contrats de `contracts/` qu'elle utilise. Ne travaille que dans **une brique**.
3. **Planifier** : propose un plan court (fichiers touchés, étapes, comment vérifier chaque critère d'acceptation). **Attends la validation explicite de l'étudiant** avant de coder. Si l'issue touche `contracts/`, applique d'abord le skill `modifier-contrat`.
4. **Coder** par petites étapes, une à la fois.
5. **Vérifier** : lance les tests et le typecheck de la brique (voir son `AGENTS.md`), et, si une API est concernée, rejoue une opération sur le mock. Rapporte les résultats tels quels, y compris les échecs.
6. **Résumer** : critères d'acceptation remplis ou non, et ce que l'étudiant doit relire en priorité.

Ne choisis pas une techno que les ADR n'ont pas tranchée : propose le skill `rediger-adr`.

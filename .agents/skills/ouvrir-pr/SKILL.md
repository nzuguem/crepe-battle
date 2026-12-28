---
name: ouvrir-pr
description: Commiter le travail et ouvrir la pull request vers develop selon les conventions du dépôt. À utiliser quand l'étudiant demande de commiter, pousser ou ouvrir une PR.
disable-model-invocation: true
---

# Commiter et ouvrir la PR

1. `git status` et `git diff` : montre à l'étudiant ce qui sera commité et attends son accord. Exclus tout secret, `.env` ou conf locale d'agent.
2. **Commit** en français, style Conventional Commits : `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`. Titre court, corps en liste, `Closes #N` (ou `Refs #N`). Garde la ligne `Co-Authored-By` de l'agent.
3. **Push** de la branche courante (jamais sur `develop` ni `main`).
4. **PR vers `develop`** avec `gh pr create`, en remplissant chaque section de `.github/pull_request_template.md`. « Comment tester » doit contenir des étapes réelles que tu as exécutées ; s'il n'y en a pas, dis-le à l'étudiant au lieu d'inventer.
5. Si `contracts/` est modifié : label `contrat` et description de l'impact (changement cassant ou non).
6. Donne le lien de la PR et rappelle de la faire relire par un membre de la team.

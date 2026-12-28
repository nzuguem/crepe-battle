#!/usr/bin/env bash
# Après une édition de mock/**/*.ts : lance le typecheck et renvoie les erreurs à l'agent.
# Usage : verif-mock.sh   (même script pour les 3 agents)
set -u
source "$(dirname "$0")/lib.sh"

est_outil_ecriture || exit 0
chemins_modifies | grep -qE '(^|/)mock/.*\.ts$' || exit 0

racine="$(cd "$(dirname "$0")/../.." && pwd)"
[ -d "$racine/mock/node_modules" ] || exit 0   # dépendances pas installées : rien à vérifier

if ! sortie="$(cd "$racine/mock" && npm run typecheck --silent 2>&1)"; then
    echo "Typecheck du mock en échec :" >&2
    echo "$sortie" >&2
    exit 2
fi

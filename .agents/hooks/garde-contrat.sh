#!/usr/bin/env bash
# Avant toute édition sous contracts/ : rappelle la règle (label `contrat`, review des 3 teams).
# Usage : garde-contrat.sh <claude|copilot|codex>
# Claude et Copilot demandent une confirmation ; Codex ne sait pas demander : il refuse.
set -u
agent="${1:-claude}"
source "$(dirname "$0")/lib.sh"

est_outil_ecriture || exit 0
chemins_modifies | grep -qE '(^|/)contracts/' || exit 0

message="Modification de contracts/ : c'est l'interface dont dépendent les 3 teams. Fais-le seulement si l'issue le demande, dans une PR dédiée avec le label « contrat » et la review des 3 teams (skill modifier-contrat)."

case "$agent" in
    claude)
        jq -n --arg m "$message" '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "ask", permissionDecisionReason: $m}}' ;;
    copilot)
        jq -n --arg m "$message" '{permissionDecision: "ask", permissionDecisionReason: $m}' ;;
    *)
        echo "$message Demande l'accord explicite de l'étudiant ; ce hook Codex refuse par défaut (désactive-le avec /hooks si l'issue l'exige)." >&2
        exit 2 ;;
esac

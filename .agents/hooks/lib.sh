#!/usr/bin/env bash
# Fonctions communes aux hooks (Claude Code, Copilot, Codex). Nécessite jq.
# Lit le JSON d'entrée de l'agent et en extrait les chemins de fichiers modifiés.
# Claude : tool_input.file_path · Copilot : toolArgs.path · Codex : patch dans tool_input.command.

hook_input="$(cat)"

# Vrai si l'outil appelé écrit dans un fichier.
est_outil_ecriture() {
    local tool
    tool="$(jq -r '.tool_name // .toolName // ""' <<<"$hook_input" | tr '[:upper:]' '[:lower:]')"
    [[ "$tool" == *edit* || "$tool" == *write* || "$tool" == *create* || "$tool" == *patch* || "$tool" == *replace* ]]
}

# Un chemin par ligne.
chemins_modifies() {
    jq -r '
        (.tool_input // .toolArgs // {})
        | if type == "string" then (try fromjson catch {command: .}) else . end
        | [.file_path?, .path?, .filePath?]
          + [(.command? // "" | tostring | scan("\\*\\*\\* (?:Update|Add|Delete) File: (.+)") | .[0])]
        | .[] | select(. != null and . != "")
    ' <<<"$hook_input" 2>/dev/null
}

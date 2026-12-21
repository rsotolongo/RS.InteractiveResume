---
name: refresh-terminal-commands
description: Update src/data/terminalCommands.js after RS.ResumeApps changes and src/data/contentResponse.js was refreshed. Finds new or changed applications, adds their commands (paths relative to the application folder), re-captures every command's output by really running it, and verifies the result. Use when the user says RS.ResumeApps changed, an application was added, or the terminal commands need refreshing.
---

# Refresh terminal commands

The procedure and its scripts live in `.claude/skills/refresh-terminal-commands/`, shared with Claude Code. Read `.claude/skills/refresh-terminal-commands/SKILL.md` and follow it exactly. Run the scripts from the repository root.

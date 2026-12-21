---
name: refresh-terminal-commands
description: Update src/data/terminalCommands.js after RS.ResumeApps changes and src/data/contentResponse.js was refreshed. Finds new or changed applications, adds their commands (paths relative to the application folder), re-captures every command's output by really running it, and verifies the result. Use when the user says RS.ResumeApps changed, an application was added, or the terminal commands need refreshing.
---

# Refresh terminal commands

`src/data/terminalCommands.js` is the script behind the simulated terminal. Each entry's `output` is a **real capture** of the command run from the application's folder, converted to colour segments. This skill redoes that whenever `RS.ResumeApps` changes. Do not hand-write output that a command can produce.

Everything lives in `.claude/skills/refresh-terminal-commands/scripts/`. Run the scripts from the repository root.

## Inputs to confirm first

- `src/data/contentResponse.js` already holds the new snapshot (usually uncommitted). Never edit it by hand.
- A checkout of `RS.ResumeApps` at the matching commit, by default `../RS.ResumeApps`. Pass `--source <path>` otherwise. Its toolchains and installed dependencies (node_modules, `.venv`) are used through a scratch copy; the checkout itself is never written to.

## Steps

1. **Diff.** `node .claude/skills/refresh-terminal-commands/scripts/diff-apps.mjs [--since <git ref>] [--source <path>]` lists new, removed and changed applications, command lines added to READMEs, and whether the checkout matches the snapshot. Stop and tell the user if files differ: a capture from a different commit is wrong.
2. **Decide the command list per changed or new application**, from its README, `package.json` scripts, `Makefile` and the root `AGENTS.md`. Follow the conventions below. Add each new command to `terminalCommands.js` with `output: []`; the refresh fills it.
3. **Plan the capture** in `scripts/plan.mjs` for anything that cannot simply be run: `keep` (needs keys, a GUI, Docker, another OS or a live service), `serve` (a server: stop it once `until` appears), `capture` (what to really run when the typed command cannot run here), `args`/`strip` (flags needed only while capturing, e.g. vitest `--reporter=default` outside a TTY), `pathPrepend` (tools inside a venv).
4. **Refresh.** `node .claude/skills/refresh-terminal-commands/scripts/refresh.mjs [--apps A,B] [--inputs "cmd1|cmd2"] [--dry-run] [--reuse] [--source <path>] [--scratch <path>]`. It copies the source to a scratch folder (junctioning `node_modules`), runs each command from its application folder, converts ANSI output, relativizes paths, applies placeholders and rewrites the file in its existing style. Read `NEEDS ATTENTION` in its output: failed commands keep their old output until fixed.
5. **Verify.** `node .claude/skills/refresh-terminal-commands/scripts/check.mjs` must print no `ERROR` (it also runs the security and privacy gates below). Then `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test` and `npm run build`; `npm run test:e2e` when the terminal UI is touched.
6. **README upkeep.** Update `README.md` / `AGENTS.md` if the list of terminal applications or the capture process changed.
7. **Report.** List every command whose output was kept rather than captured, and why. Stop any server or process the run left behind (only ones this run started). Do not commit unless asked.

## Conventions the file follows

- Structure: `{ application, name, [locales, downloadFormats, outputDialog], commands: [{ input, description, output, [instructions], [default] }] }`. `application` equals the root folder name in `contentResponse.js`. Applications are alphabetical; applications without commands are not listed.
- `name` is `Spaced Name (Language/Framework/...)`. `description` is one short sentence ending in a full stop.
- **Paths are relative to the application folder** the command runs in. README text written from the repository root (`python AllContracts/check.py`, `docker compose -f EvidenceCollector/compose.yaml`) becomes `python check.py`, `docker compose -f compose.yaml`. No drive letters, `/Users`, `/home`, temp folders, `..` or other applications' folders, in commands or output. A path that is the folder itself prints as `.`; the run folder prefix is stripped; backslashes become `/` inside paths. A leading `.\` is kept only for a Windows-only executable command typed that way.
- Node applications list every `package.json` script, plus `npm audit`, `npm install` and `npm test`. `test`/`test:*` entries get `--reporter=default` while capturing (`plan.mjs`).
- Flags: `default: true` on the single command the Run button should use when none shows a dialog; `instructions: ['showOutputDialog = true']` on the commands that open the application's `outputDialog`.
- Output lines are a string, or an array of `{ text, color?, background?, bold?, dim? }` (colours: black red green yellow blue magenta cyan white muted). Playwright's `ok` becomes `✓`. A clock value that changes per run uses a placeholder resolved at display time (`{{time24}}` for the vitest `Start at` line; also `{{iso}}`, `{{epoch}}`, `{{isoFile}}`, `{{httpd}}`, `{{time}}`).
- The file has LF line endings, 4-space indentation and no semicolons, and is Prettier-ignored. `serialize.mjs` reproduces its style.

## How captures are made (so results match the stored style)

- AI-agent variables (`CLAUDE*`, `AI_AGENT`, …) are removed from the child environment. Otherwise vitest switches to a minimal reporter and the per-file `✓` lines disappear. `FORCE_COLOR=1` supplies colours.
- Commands the stored output shows on Linux (`python`/venv tools, `ld`, `./contact`, `verify_output.py ./contact`) run in WSL through `linux` rules in `plan.mjs`; the rest run on Windows. `copy: true` rsyncs the application into the WSL home first (needed for a venv); otherwise the scratch folder is used in place. Windows-only forms (`.\contact.exe`) run on Windows.
- The scratch copy leaves out build and dependency folders (`node_modules`, `.venv`, `dist`, `bin`, `obj`, `target`, `build`, composer `vendor`, …) and junctions `node_modules` back to the checkout. `composer install` is captured in its steady state (a first run installs, the captured second run prints "Nothing to install").
- Some stored outputs are curated like the originals: Maven keeps only `[INFO]/[WARNING]/[ERROR]` lines and drops repository and agent noise; dotnet runs with `-tl:on` and keeps only restore, per-project and build summary lines.
- The username is replaced by `user` and home folders by `~/`. Kept outputs get the same pass, so old captures lose absolute paths too.

## Security and privacy gates

`normalize.mjs` applies these to every output (captured and kept) when `refresh.mjs` writes the file, and `check.mjs` fails on any breach. A refresh is not done until `check.mjs` prints no `ERROR`.

- **Local addresses become `localhost`:** `127.x.x.x`, `0.0.0.0`, `10.x`, `172.16-31.x` and `192.168.x.x`. The one exception is a Docker `-p 127.0.0.1:PORT:PORT` publish flag, which needs an IP.
- **No private data:** the machine's user name and host name, home folders (`/home/x`, `/Users/x`, `C:\Users`), temp or scratch paths, MAC addresses, and any email other than the allowlist in `plan.mjs` (`allowedEmails`: the public resume contact and the GoLink vendor address). A started-by user becomes `user`, home folders become `~/`.
- **No secrets:** API keys, GitHub tokens, AWS keys, private keys, JWTs, bearer tokens, `password=`/`token=`/`api_key=` values. Never run commands that need a secret; keep their old output.
- **No injectable content:** `<script>`, `<iframe>`, `<object>`, `<embed>`, `javascript:`, `on…=` handlers, control characters (the terminal prints output as text, but keep it inert anyway).
- **Dependencies:** run `npm audit --omit=dev` and say what it reports.
- Edit a captured line by hand only to satisfy one of these gates, and say so in the report.

## Known gaps to revisit

- Kept (not re-captured), because they need keys, servers, a GUI, Docker or another OS: the Caddy commands, `npm run embed`, GitHubRepositories `dev`, `dev:cloud`, `seed`, `start` and `audit` (the real audit now reports dev-dependency advisories), DevTools `lazbuild` and `./DevTools`, MarkupUtils `make`, `make test`, `make serve`, SkillsSummarizer `uvicorn`, and LinkedInProfile `dotnet test` (needs Docker for Testcontainers).
- EvidenceCollector `docker compose -f compose.yaml up -d`, `python -B smoke.py` and `docker compose -f compose.yaml down` need Docker Desktop running. Their capture rules already exist in `plan.mjs` (smoke starts LinkedInProfile on 61250 with the OTEL variables). Start Docker, add the three commands to the application in `terminalCommands.js` with `output: []`, then run `refresh.mjs --apps EvidenceCollector`.
- AllContracts `check.py <Service> ...` runs need a disposable service on a loopback port and are not captured.

## Never

- Run commands that call paid or rate-limited services (`npm run embed`, `npm run record-evaluation`, live Gemini evaluations) or need a secret. Keep their existing output.
- Write to the `RS.ResumeApps` checkout or to `vendor/RS.ResumeApps`.
- Leave dev servers, Docker containers or the emulator running.
- Invent output. If a command cannot be run here, keep the old output (or leave the command out) and say so.

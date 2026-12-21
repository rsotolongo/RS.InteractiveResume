# AGENTS.md

Guidance for AI coding agents working in this repository. [README.md](README.md) describes how the app works; this file says how to change it safely.

## What this is

A Visual Studio-style interactive resume: Vue 3, TypeScript and Vite, a static single-page app. It shows the source of the applications in `RS.ResumeApps` in an Explorer, and a simulated terminal runs their commands. Some commands open a dialog that renders a real application (Business Card, Short Bio, Full Bio, Portfolio Landing, DevTools). Production runs on Cloud Run behind Caddy at https://ricardosotolongo.com.

## Layout

| Path                                                          | Holds                                                                                                      |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `src/App.vue`                                                 | Workspace shell: menus, Explorer, editor, terminal, theme, dialogs                                         |
| `src/components/`                                             | One component per UI part. `BusinessCard`, `ShortBio`, `FullBio`, `PortfolioLanding` wrap vendored apps    |
| `src/services/`                                               | Pure logic: content loading, indentation, exports (PDF, DOCX, JSON, XML, Markdown), custom element loaders |
| `src/fileTypes.ts`                                            | Extension to icon, color and highlight language. Drawn symbols live in the `symbols` map                   |
| `src/data/terminalCommands.js`                                | Simulated terminal script per application. Applications without commands are not listed                    |
| `src/data/contentResponse.js`                                 | Bundled snapshot of every application's files, kept on one line. Generated: never edit by hand             |
| `vendor/RS.ResumeApps`                                        | Private git submodule on the `dist` branch with the built apps. Never edit it from here                    |
| `vite.config.ts`                                              | Virtual modules for the file tree, API proxies, vendored asset copy                                        |
| `tests/`, `e2e/`                                              | Vitest (jsdom) unit tests; Playwright end-to-end and axe accessibility tests                               |
| `terraform/`, `Dockerfile`, `Caddyfile`, `.github/workflows/` | Hosting and delivery, see below                                                                            |

Application folders are matched by name: the `application` field in `terminalCommands.js` must equal the root folder name in `contentResponse.js`.

## Commands

```bash
npm ci
npm run dev           # Vite dev server, proxies the API routes
npm run lint          # eslint --max-warnings 0, includes vuejs-accessibility
npm run format:check  # prettier; npm run format fixes
npm run typecheck     # vue-tsc
npm test              # vitest
npm run test:e2e      # playwright (starts its own dev server on 4175)
npm run build         # typecheck + vite build
```

A task is done when lint, format check, typecheck, unit tests and build pass. Run `npm run test:e2e` for UI changes; its server proxies to the deployed APIs, so it needs network access.

## Working agreements

- **Git.** Work on the checked-out branch and do not create branches unless asked. Do not commit or push unless asked. Commits are authored by the user and carry no agent co-author or "generated with" line. Stage only the files of the change and mention anything else that is modified.
- **Surgical changes.** Touch only what the request needs. Mention unrelated problems or dead code instead of fixing them.
- **Comments.** Default to none. Keep one only for a non-obvious why, an invariant or a deliberate deviation. No commented-out code.
- **Formatting.** Prettier: no semicolons, single quotes, width 100. LF line endings only (`.gitattributes`). Match the surrounding style.
- **No suppressions.** Do not disable a lint rule inline to get green. The few per-file ESLint overrides in `eslint.config.js` each carry a reason; add one only with a reason and only for the file involved.
- **Accessibility.** WCAG 2.2 AA: labelled controls, keyboard operation, visible focus, 44 px touch targets, contrast in both themes (`data-theme` on `.app`), live regions for status. `e2e/accessibility.spec.ts` runs axe; keep it green.
- **README upkeep.** After a change, check whether `README.md` or this file needs an update and make it.
- **Secrets.** Never commit `.env`, `.env.local` or tokens. Tracked env files hold public origins only: `.env.example`, `.env.development`, `.env.production`.
- **Verify before claiming.** Run the checks. For UI work, look at the result in a browser or screenshot. State plainly what was not verified.

## Conventions that are easy to break

- **Same-origin API routes.** The browser calls `/v1/content`, `/v1/profile`, `/v1/repositories`, `/ws`, `/v1/compare` and `/v1/summarize`. Vite proxies them in development and Caddy in production. A new route must be added to `vite.config.ts`, `Caddyfile`, and `proxied_apis` in `terraform/main.tf`.
- **`.env.production` is the single source of API origins.** Terraform reads it and passes the origins to the container, so keep entries as `https://host` values. `MARKUP_UTILS_BASE_URL` is baked into the build because the browser links to it.
- **Custom elements.** `short-bio`, `full-bio` and `portfolio-landing` are loaded from the submodule on demand (hashed filenames found with `import.meta.glob`) and listed in `isCustomElement` in `vite.config.ts`.
- **Adding a file type.** Add the extension to `types` in `src/fileTypes.ts`. For a drawn icon add a 16x16 stroke path to `symbols` (text badges need none). Set `language` only for languages registered in `FilePreview.vue`. Add a case to `tests/fileTypes.test.ts`.
- **Indentation.** The content API trims lines; `src/services/indent.ts` and `pascalIndent.ts` rebuild them for display. Extend them for a new language instead of editing stored content.
- **Updating vendored apps.** `git submodule update --remote vendor/RS.ResumeApps`, then commit the new pointer. The submodule is private and needs GitHub access.
- **Refreshing terminal commands.** When `RS.ResumeApps` changes, run the `refresh-terminal-commands` skill (`.claude/skills/refresh-terminal-commands/SKILL.md`; Codex finds it through the pointer in `.agents/skills/refresh-terminal-commands/`). It re-captures each command's output from a scratch copy of the sibling `RS.ResumeApps` checkout, keeps every path relative to the application folder, and runs `check.mjs`. Never hand-edit captured output or run commands that call paid APIs.
- **Tests.** Names describe the behavior. Mock `fetch` and the content route; do not hit real services from unit tests, because they sit behind rate limits and model quotas.

## Delivery

- **CI** (`.github/workflows/ci.yml`): checks, Playwright, container build and smoke test, Terraform fmt and validate.
- **Deploy** (`deploy.yml`, push to `main`): repeats the checks, builds the image with no cloud credentials, then a separate job authenticates through Workload Identity Federation and runs `terraform/deploy.sh`. The Google project is `rs-interactive-resume`, region `us-central1`.
- **Secrets and variables.** The `RESUME_APPS_TOKEN` secret (read-only token for this repository and `RS.ResumeApps`) lets checkouts fetch the private submodule. `INTERACTIVE_RESUME_*` repository variables hold identifiers only.
- **Terraform.** `terraform/bootstrap/` is applied by hand with the owner's credentials; `terraform/` is applied by CI. Run `terraform fmt -recursive terraform` before committing. Never commit `terraform.tfvars` or state.
- **Actions** are pinned by commit SHA. Keep them pinned when updating.
- **Custom domain.** `ricardosotolongo.com` is a Cloud Run domain mapping created by hand, not by Terraform, because it needs the owner's verified Google account. Deploys do not affect it.
- **Do not apply infrastructure, change DNS or rotate credentials** without being asked.

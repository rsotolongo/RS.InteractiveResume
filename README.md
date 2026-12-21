# RS Interactive Resume

A Visual Studio-style interactive resume built with Vue 3, TypeScript and Vite.

Clone with `git clone --recurse-submodules`, or run `git submodule update --init` in an existing clone (the submodule is private, so this needs GitHub access to `rsotolongo/RS.ResumeApps`).

## Scripts

| Command             | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server                          |
| `npm run build`     | Type-check and build for production           |
| `npm run lint`      | ESLint, including `vuejs-accessibility` rules |
| `npm run typecheck` | `vue-tsc --noEmit`                            |
| `npm test`          | Unit tests (Vitest)                           |
| `npm run test:e2e`  | Playwright end-to-end and accessibility tests |

## Workspace

**File → Open Folder** loads an application (it lists only those with at least one command in `src/data/terminalCommands.js`) and **File → Close Folder** unloads it. The **Run** button under Explorer enters, in the terminal, the first command of the open application whose `instructions` include `showOutputDialog = true`, or else the command marked `default: true`; it is disabled when the open application has neither, or none is open.

Each command's `output` in `src/data/terminalCommands.js` is a real capture of that command run from its application's folder, so every path is relative to the application. After `RS.ResumeApps` changes and `src/data/contentResponse.js` is refreshed, run the project skill `refresh-terminal-commands` (`.claude/skills/refresh-terminal-commands/`, also exposed to Codex through `.agents/skills/refresh-terminal-commands/`) to add new applications and commands, re-capture the outputs and check the result.

## Business Card, Short Bio, Full Bio and Portfolio Landing

`vendor/RS.ResumeApps` is a git submodule tracking the `dist` branch of `rsotolongo/RS.ResumeApps`, which holds one folder per app.

`BusinessCard/` holds the Business Card sources: `components/BusinessCard.vue`, `services/profileService.ts` and the fallback `data/profileResponse.{en,es}.js` with their `.d.ts`. `TerminalPanel.vue` imports the component from the submodule and this app compiles it. The fallback files have no `export`, so `vite.config.ts` appends `export { profileResponse }` to them.

`ShortBio/` holds the ShortBio Angular build. Running `npm run dev` or `ng serve` in the ShortBio terminal opens a dialog with `<short-bio slug="rsotolongo">`, its `locale` following the dialog's language picker. `src/services/shortBioElement.ts` finds the hashed `ShortBio/browser/main-*.js` with `import.meta.glob` and imports it only when the dialog opens, which registers the `short-bio` custom element; `vite.config.ts` tells Vue to treat `short-bio` as a custom element. The element renders in a shadow root, so its styles and the workspace styles stay apart, and it requests `/v1/profile/{slug}` through the dev server proxy, falling back to its bundled profile.

`FullBio/` holds the FullBio React build. Running `npm run dev` in the FullBio terminal opens a dialog with `<full-bio slug="rsotolongo">`, its `locale` following the language picker. `src/services/fullBioElement.ts` loads the hashed `FullBio/browser/main-*.js` the same way, registering the `full-bio` custom element, which `vite.config.ts` also treats as a custom element.

`PortfolioLanding/` holds a plain JavaScript custom element. Running `npm run dev` in the PortfolioLanding terminal opens a dialog with `<portfolio-landing slug="rsotolongo">`. `src/services/portfolioLandingElement.ts` adds `portfolio-landing.js` as a classic script, because it loads its jQuery, Bootstrap and fallback data relative to its own URL, and `vite.config.ts` copies the folder unbundled into the build. The element requests `/v1/repositories/{slug}` from the same origin (see API endpoints), falling back to its bundled data.

To pick up newer Business Card, ShortBio, FullBio or PortfolioLanding output, run `git submodule update --remote vendor/RS.ResumeApps` and commit the new submodule commit.

## API endpoints

The app requests `/v1/content`, `/v1/profile/{slug}` and `/v1/repositories/{slug}` from the same origin. Vite proxies them using `CONTENT_API_BASE_URL`, `PROFILE_API_BASE_URL` and `REPOSITORIES_API_BASE_URL`: `.env.development` points at the local APIs (`npm run dev`), `.env.production` at the deployed ones (`npm run preview`). Put overrides in `.env.local`. The DevTools dialog also posts to `/ws`, `/v1/summarize` and `/v1/compare`, proxied the same way to `SKILLS_CATALOG_BASE_URL`, `SKILLS_SUMMARIZER_API_BASE_URL` and `EXPERIENCE_COMPARER_API_BASE_URL`; the values in `.env.production` end in a path, so the proxy needs plain origins like those in `.env.development`.

## CI and deployment

`.github/workflows/ci.yml` gates every pull request and push to `main`: lint, format check, typecheck, unit tests and build; the Playwright suite (including the axe checks); a container build that serves the image and calls `/health/live`; and `terraform fmt` plus `validate` on both stacks. `.github/workflows/deploy.yml` runs on pushes to `main`: it repeats the checks, builds the image without any Google Cloud credentials, then a separate job authenticates through Workload Identity Federation, pushes the image to Artifact Registry and applies Terraform. Actions are pinned by commit SHA, and checkouts fetch the private `vendor/RS.ResumeApps` submodule with the `RESUME_APPS_TOKEN` repository secret: a fine-grained personal access token with read-only Contents access to this repository and to `RS.ResumeApps`.

The image (`Dockerfile`) builds `dist/` and serves it with Caddy (`Caddyfile`) on Cloud Run. Caddy also proxies the same-origin API routes (`/v1/content`, `/v1/profile`, `/v1/repositories`, `/ws`, `/v1/compare`, `/v1/summarize`) to the deployed APIs. Terraform reads those origins from `.env.production` and passes them to the container as environment variables, so that file stays the single source.

`terraform/bootstrap/` runs once by hand with your own credentials. It enables the APIs and creates the state bucket, the Artifact Registry repository, the runtime service account, the GitHub Workload Identity pool restricted to this repository id and branch, the deploy service account and an optional budget alert. Copy `terraform.tfvars.example` to `terraform.tfvars`, run `terraform init && terraform apply`, then run the `github_variables_commands` output to set the `INTERACTIVE_RESUME_*` repository variables (identifiers only, no secrets). `terraform/` holds the Cloud Run service that `deploy.sh` applies from CI.

## Custom domain

Production is served at https://ricardosotolongo.com (default hostname: https://interactive-resume-aymg466r6q-uc.a.run.app). The domain is a Cloud Run domain mapping to the `interactive-resume` service in `rs-interactive-resume` / `us-central1`. It is created by hand, not by Terraform, because the mapping needs a Google account verified as the domain owner, and deploys leave it untouched. DNS is hosted at Squarespace, with the four `A` and four `AAAA` records that the mapping lists on `@` and, optionally, `www` as a `CNAME` to `ghs.googlehosted.com`. To recreate it:

```bash
gcloud domains verify ricardosotolongo.com
gcloud beta run domain-mappings create --service interactive-resume --domain ricardosotolongo.com --region us-central1 --project rs-interactive-resume
gcloud beta run domain-mappings describe --domain ricardosotolongo.com --region us-central1 --project rs-interactive-resume
```

Add the records from `resourceRecords` at the DNS host and wait until `CertificateProvisioned` is `True`. Leave other records alone; `blog` and `pensamientos` point to GitHub Pages and the `g576fvjhihte` CNAME is Google's ownership verification.

## Downloads

Each entry in `src/data/terminalCommands.js` may list `downloadFormats`. The result dialog's Download button saves the shown content in the first format; its arrow lists the others. Business Card exports `png` and `jpg` with `html-to-image`, and `vcf` (a vCard 4.0 contact with name, email, phone and website from the English profile, built by `vCardExport.ts`). Short Bio and Full Bio load the profile and build `pdf` (`jspdf`), `docx` (`docx`), `json`, `xml` and `md` (Markdown) in the browser, in the language chosen in the dialog. Short Bio exports what its one-page element shows: the 2 latest experiences with 3 highlights each, the latest project and education, and the core skills (`shortBioProfile.ts` mirrors those limits). Full Bio exports every section the screen shows, in the same order, labels and sorting (`fullBioDocument.ts` mirrors the FullBio sections), with the same heading style in PDF and DOCX; its JSON and XML hold the whole profile. Every XML download links the MarkupUtils stylesheet (`/xslt/{short,full}-bio-{en,es}`) and schema (`/xsd/{short,full}-bio`) under `MARKUP_UTILS_BASE_URL`, which is built into the app (`.env.development` for `npm run dev`, `.env.production` for builds). `src/services/sharedExport.ts` holds what both bio exports share.

An entry may also set `outputDialog` to a self-closing component tag, such as `<ShortBio slug="rsotolongo" :locale="selectedLocale" />`. The result dialog renders that component (`BusinessCard`, `DevTools`, `ShortBio`, `FullBio` or `portfolio-landing`) when a command whose `instructions` include `showOutputDialog = true` finishes; a `:` attribute reads its value from the dialog state (`selectedLocale`).

## File viewer indentation

The content API trims every line, so `src/services/indent.ts` rebuilds indentation when a file is shown: bracket depth for PHP, C#, TypeScript, JavaScript, CSS, JSON and Terraform, tag depth for XML, HTML and Vue, and `begin`/`end`, `try`, `case`, class and section depth for Pascal (`.pas`, `.pp`, `.inc`, `.lpr`, `.dpr`; `src/services/pascalIndent.ts`). It is a best-effort approximation, not a formatter, and leaves other file types as received.

## Mobile

The layout adapts below 768px with 44px touch targets and safe-area insets. The app ships a web app manifest, an `apple-touch-icon` and a `theme-color` that follows the selected theme, so it can be added to a home screen. Hover styles apply only on hover-capable devices.

## Accessibility

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level AA.

Automated coverage (`e2e/accessibility.spec.ts`):

- axe-core scans with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and best-practice tags across the menus, dialogs, Preferences, both themes, the terminal, the Business Card and the Short Bio.
- Keyboard navigation, focus restoration after dialogs and menus close, and a visible focus indicator.
- Reflow at 320 CSS pixels, 200% zoom, and portrait and landscape orientations, plus text-spacing overrides.
- Forced-colors (high contrast) mode.
- Static checks through `eslint-plugin-vuejs-accessibility`.

Automated tools detect only part of WCAG. Before a release, test manually with a screen reader (NVDA or JAWS on Windows, VoiceOver on macOS and iOS), covering the terminal log announcements, the menu bar, dialog focus handling and the Business Card.

### Reporting barriers

If you find something that is hard or impossible to use with assistive technology, open an issue in this repository describing the page, your browser and assistive technology, and what happened.

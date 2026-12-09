const terminalCommands = [
    {
        application: "AppsContent",
        name: "Apps Content (PHP/Laravel)",
        commands: [
            {
                input: "caddy run --config Caddyfile.local --adapter caddyfile",
                description: "Start the local HTTPS reverse proxy.",
                output: [
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  maxprocs: Leaving GOMAXPROCS=16: CPU quota undefined" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  GOMEMLIMIT is updated  {\"GOMEMLIMIT\":14887338393,\"previous\":9223372036854776000}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  using config from file  {\"file\":\"Caddyfile.local\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  adapted config to JSON  {\"adapter\":\"caddyfile\"}" },
                    ],
                    [
                        { text: "WARN", color: "yellow" },
                        { text: "  admin  admin endpoint disabled" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  tls.cache.maintenance  started background certificate maintenance" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  http.auto_https  automatic HTTP->HTTPS redirects are disabled  {\"server_name\":\"srv0\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  pki.ca.local  root certificate trust store installation disabled; unconfigured clients may show warnings  {\"path\":\"storage:pki/authorities/local/root.crt\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  http  enabling HTTP/3 listener  {\"addr\":\"127.0.0.1:61100\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  http  enabling HTTP/3 listener  {\"addr\":\"[::1]:61100\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  http.log  server running  {\"name\":\"srv0\",\"protocols\":[\"h1\",\"h2\",\"h3\"]}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  http  enabling automatic TLS certificate management  {\"domains\":[\"localhost\"]}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  autosaved config (load with --resume flag)  {\"file\":\"/home/user/.config/caddy/autosave.json\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  serving initial configuration" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  tls  storage cleaning happened too recently; skipping for now  {\"storage\":\"FileStorage:/home/user/.local/share/caddy\",\"try_again_in\":86400}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  tls  finished cleaning storage units" },
                    ],
                ]
            },
            {
                input: "composer install",
                description: "Install PHP dependencies with Composer.",
                output: [
                    "Installing dependencies from lock file (including require-dev)",
                    "Verifying lock file contents can be installed on current platform.",
                    "Nothing to install, update or remove",
                    "Generating optimized autoload files",
                    "> Illuminate\\Foundation\\ComposerScripts::postAutoloadDump",
                    "> @php artisan package:discover --ansi",
                    "",
                    [
                        { text: "  " },
                        { text: " INFO ", color: "black", background: "blue" },
                        { text: " Discovering packages.  " },
                    ],
                    "",
                    [
                        { text: "  nesbot/carbon " },
                        { text: ".................................................................................................", color: "muted" },
                        { text: " " },
                        { text: "DONE", color: "green", bold: true },
                    ],
                    [
                        { text: "  nunomaduro/collision " },
                        { text: "..........................................................................................", color: "muted" },
                        { text: " " },
                        { text: "DONE", color: "green", bold: true },
                    ],
                    [
                        { text: "  nunomaduro/termwind " },
                        { text: "...........................................................................................", color: "muted" },
                        { text: " " },
                        { text: "DONE", color: "green", bold: true },
                    ],
                    "",
                    "80 packages you are using are looking for funding.",
                    "Use the `composer fund` command to find out more!",
                ]
            },
            {
                input: "php artisan serve",
                description: "Start the Laravel HTTP server.",
                output: [
                    [
                        { text: "  " },
                        { text: " INFO ", color: "black", background: "blue" },
                        { text: " Server running on " },
                        { text: "[http://127.0.0.1:61150]", bold: true },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "Press Ctrl+C to stop the server", color: "yellow", bold: true },
                    ],
                ]
            },
            {
                input: "php artisan test",
                description: "Run the AppsContent feature tests.",
                output: [
                    "",
                    [
                        { text: "  " },
                        { text: " PASS ", color: "black", background: "green" },
                        { text: " Tests\\Feature\\ContentTest" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " content returns apps with nested folders and file contents " },
                        { text: "0.26s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " content can return a javascript declaration from the same snapshot " },
                        { text: "0.04s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " content javascript uses the requested declaration keyword and name " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " head negotiates javascript without a body " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " missing github token is rejected without preventing cache clear " },
                        { text: "0.02s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " invalid github repository is rejected before contacting github " },
                        { text: "0.01s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " request logs correlate cache and admin events without logging sensitive data " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " snapshot is cached for one week " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " cache lock timeout logs a warning with the request id " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " clear cache forces a new snapshot download " },
                        { text: "0.04s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " cache clear rejects missing and incorrect keys without evicting the snapshot " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " both routes share a daily limit per ip " },
                        { text: "0.05s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " admin can reset the callers daily limit after it is exhausted " },
                        { text: "0.05s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " admin can reset another ip without resetting its own quota " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " content reports github failure " },
                        { text: "0.02s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " only the content admin and health routes are registered " },
                        { text: "0.01s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " health live reports healthy without credentials or github access " },
                        { text: "0.01s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " health ready reports healthy when the cache works " },
                        { text: "0.01s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " health ready reports unhealthy when the cache fails " },
                        { text: "0.02s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " health ready reports unhealthy when the cache loses the value " },
                        { text: "0.01s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " content rejects an invalid archive " },
                        { text: "0.02s", color: "muted" },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: " PASS ", color: "black", background: "green" },
                        { text: " Tests\\Feature\\JavaScriptResponseTest" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " middleware formats other json endpoints without changing status or custom headers " },
                        { text: "0.03s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " middleware minimizes only for the case insensitive true value " },
                        { text: "0.02s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " middleware uses the requested declaration keyword and name " },
                        { text: "0.02s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " middleware rejects an invalid declaration or name before running the route " },
                        { text: "0.02s", color: "muted" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: " middleware formats a top level scalar and leaves errors and non json responses alone " },
                        { text: "0.02s", color: "muted" },
                    ],
                    "",
                    [
                        { text: "  Tests:  ", dim: true },
                        { text: "26 passed", color: "green", bold: true },
                        { text: " (244 assertions)" },
                    ],
                    [
                        { text: "  Duration:  ", dim: true },
                        { text: "1.36s" },
                    ],
                ]
            }
        ]
    },
    {
        application: "BusinessCard",
        name: "Business Card (TypeScript/Vue)",
        downloadFormats: ["png", "jpg"],
        output: '<BusinessCard slug="rsotolongo" portfolioUrl="https://github.com/rsotolongo" />',
        commands: [
            {
                input: "npm audit",
                description: "Audit npm dependencies for vulnerabilities.",
                output: [
                    "found 0",
                    [
                        { text: " 0 ", color: "green" }
                    ],
                    "vulnerabilities"
                ]
            },
            {
                input: "npm install",
                description: "Install npm dependencies.",
                output: [
                    "up to date, audited 210 packages in 2s",
                    "",
                    "46 packages are looking for funding",
                    "  run `npm fund` for details",
                    "",
                    [
                        { text: "found 0 vulnerabilities", color: "green" }
                    ],
                ]
            },
            {
                input: "npm run build",
                description: "Build the production bundle.",
                output: [
                    "> build",
                    "> vite build",
                    "",
                    [
                        { text: "vite v8.3.8 ", color: "cyan" },
                        { text: "building client environment for production...", color: "green" },
                    ],
                    "transforming...",
                    [
                        { text: "✓", color: "green" },
                        { text: " 2161 modules transformed." },
                    ],
                    "rendering chunks...",
                    "computing gzip size...",
                    [
                        { text: "dist/", dim: true },
                        { text: "index.html                  ", color: "green" },
                        { text: "  0.39 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.26 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "index-D99g4yVt.css   ", color: "magenta" },
                        { text: "  6.41 kB", bold: true, dim: true },
                        { text: " │ gzip:  1.82 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "browser-nuGuzMK9.js  ", color: "cyan" },
                        { text: " 23.45 kB", bold: true, dim: true },
                        { text: " │ gzip:  8.85 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "index-BlZHLt3k.js    ", color: "cyan" },
                        { text: "102.73 kB", bold: true, dim: true },
                        { text: " │ gzip: 39.51 kB", dim: true },
                    ],
                    "",
                    [
                        { text: "✓ built in 700ms", color: "green" },
                    ],
                ]
            },
            {
                input: "npm run dev",
                description: "Simulate starting the development server.",
                output: [
                    "> dev",
                    "> vite",
                    "",
                    "Port 5173 is in use, trying another one...",
                    "",
                    [
                        { text: "  " },
                        { text: "VITE", color: "green", bold: true },
                        { text: " v8.3.8", color: "green" },
                        { text: "  " },
                        { text: "ready in ", dim: true },
                        { text: "513", bold: true },
                        { text: " ms" },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  " },
                        { text: "Local", bold: true },
                        { text: ":   " },
                        { text: "http://localhost:", color: "cyan" },
                        { text: "5174", color: "cyan", bold: true },
                        { text: "/", color: "cyan" },
                    ],
                    [
                        { text: "  ", dim: true },
                        { text: "➜", dim: true, color: "green" },
                        { text: "  ", dim: true },
                        { text: "Network", dim: true, bold: true },
                        { text: ": use ", dim: true },
                        { text: "--host", bold: true },
                        { text: " to expose", dim: true },
                    ],
                ],
                instructions: [
                    "showResultDialog = true",
                ]
            },
            {
                input: "npm run preview",
                description: "Simulate serving the production bundle.",
                output: [
                    "> preview",
                    "> vite preview",
                    "",
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  " },
                        { text: "Local", bold: true },
                        { text: ":   " },
                        { text: "http://localhost:", color: "cyan" },
                        { text: "4173", color: "cyan", bold: true },
                        { text: "/", color: "cyan" },
                    ],
                    [
                        { text: "  ", dim: true },
                        { text: "➜", dim: true, color: "green" },
                        { text: "  ", dim: true },
                        { text: "Network", dim: true, bold: true },
                        { text: ": use ", dim: true },
                        { text: "--host", bold: true },
                        { text: " to expose", dim: true },
                    ],
                ],
                instructions: [
                    "showResultDialog = true",
                ]
            },
            {
                input: "npm run test",
                description: "Run the BusinessCard tests.",
                output: [
                    "> test",
                    "> node scripts/test.js",
                    "",
                    "",
                    [
                        { text: " RUN ", bold: true, color: "black", background: "cyan" },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: "BusinessCard", color: "muted" },
                    ],
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "2 passed", bold: true, color: "green" },
                        { text: " (2)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "9 passed", bold: true, color: "green" },
                        { text: " (9)", color: "muted" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 849ms" },
                        { text: " (tests 59%, import 31%, transform 8%, worker 1%)", dim: true },
                    ],
                ]
            },
            {
                input: "npm run clean",
                description: "Remove the production build artifacts.",
                output: [
                    "> clean",
                    "> rimraf dist",
                ]
            },
            {
                input: "npm run format",
                description: "Format project files with Prettier.",
                output: [
                    "> format",
                    "> prettier --write .",
                    "",
                    [
                        { text: ".prettierrc.json", color: "muted" },
                        { text: " 18ms (unchanged)" },
                    ],
                    [
                        { text: "App.vue", color: "muted" },
                        { text: " 46ms (unchanged)" },
                    ],
                    [
                        { text: "data/profileResponse.d.ts", color: "muted" },
                        { text: " 22ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/card.spec.js", color: "muted" },
                        { text: " 38ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/component.html", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/status.spec.js", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "eslint.config.js", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "index.html", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "main.js", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "package.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "playwright.config.js", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 30ms (unchanged)" },
                    ],
                    [
                        { text: "scripts/test.js", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "services/profileService.ts", color: "muted" },
                        { text: " 26ms (unchanged)" },
                    ],
                    [
                        { text: "tests/generatedProfileResponse.test.js", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "tests/profileService.test.js", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "vite.config.js", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                ]
            },
            {
                input: "npm run format:check",
                description: "Check project formatting with Prettier.",
                output: [
                    "> format:check",
                    "> prettier --check .",
                    "",
                    "Checking formatting...",
                    "All matched files use Prettier code style!",
                ]
            },
            {
                input: "npm run lint",
                description: "Check code with ESLint.",
                output: [
                    "> lint",
                    "> eslint . --max-warnings 0",
                ]
            },
            {
                input: "npm run rebuild",
                description: "Clean and build the production bundle.",
                output: [
                    "> rebuild",
                    "> npm run clean && npm run build",
                    "",
                    "",
                    "> clean",
                    "> rimraf dist",
                    "",
                    "",
                    "> build",
                    "> vue-tsc --noEmit && vite build",
                    "",
                    [
                        { text: "vite v8.3.8 ", color: "cyan" },
                        { text: "building client environment for production...", color: "green" },
                    ],
                    "transforming...",
                    [
                        { text: "✓", color: "green" },
                        { text: " 2161 modules transformed." },
                    ],
                    "rendering chunks...",
                    "computing gzip size...",
                    [
                        { text: "dist/", dim: true },
                        { text: "index.html                  ", color: "green" },
                        { text: "  0.39 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.26 kB", dim: true },
                    ],
                    [
                        { text: "dist/", dim: true },
                        { text: "assets/", dim: true },
                        { text: "index-BCC5xuKn.css   ", color: "magenta" },
                        { text: "  6.41 kB", bold: true, dim: true },
                        { text: " │ gzip:  1.82 kB", dim: true },
                    ],
                    [
                        { text: "dist/", dim: true },
                        { text: "assets/", dim: true },
                        { text: "browser-YbHpawkd.js  ", color: "cyan" },
                        { text: " 23.45 kB", bold: true, dim: true },
                        { text: " │ gzip:  8.85 kB", dim: true },
                    ],
                    [
                        { text: "dist/", dim: true },
                        { text: "assets/", dim: true },
                        { text: "index-Dzc38LTF.js    ", color: "cyan" },
                        { text: "102.87 kB", bold: true, dim: true },
                        { text: " │ gzip: 39.58 kB", dim: true },
                    ],
                    "",
                    [
                        { text: "✓ built in 868ms", color: "green" },
                    ],
                ]
            },
            {
                input: "npm run test:e2e",
                description: "Run the Playwright browser tests.",
                output: [
                    "> test:e2e",
                    "> playwright test",
                    "",
                    "",
                    [
                        { text: "Running ", dim: true },
                        { text: "8" },
                        { text: " tests using ", dim: true },
                        { text: "2" },
                        { text: " workers", dim: true },
                    ],
                    "",
                    [
                        { text: "{{time}}", dim: true },
                        { text: " " },
                        { text: "[vite]", color: "cyan", bold: true },
                        { text: " " },
                        { text: "(client)", color: "muted", dim: true },
                        { text: " Re-optimizing dependencies because lockfile has changed" },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "1 ", dim: true },
                        { text: "e2e/card.spec.js:5:3 › public card, keyboard and accessibility at 1280px" },
                        { text: " (1.1s)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "2 ", dim: true },
                        { text: "e2e/status.spec.js:11:3 › announces loading and Profile unavailable. in the same pre-existing live region" },
                        { text: " (1.2s)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "4 ", dim: true },
                        { text: "e2e/status.spec.js:11:3 › announces loading and Profile loaded. in the same pre-existing live region" },
                        { text: " (494ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "3 ", dim: true },
                        { text: "e2e/card.spec.js:5:3 › public card, keyboard and accessibility at 320px" },
                        { text: " (884ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "5 ", dim: true },
                        { text: "e2e/card.spec.js:48:1 › keeps the bundled card visible without rendering fallback controls or copy" },
                        { text: " (199ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "6 ", dim: true },
                        { text: "e2e/card.spec.js:62:1 › shows a live card with missing contact fields" },
                        { text: " (208ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "7 ", dim: true },
                        { text: "e2e/card.spec.js:71:1 › contact actions reflow at 200% zoom" },
                        { text: " (323ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "ok", color: "green" },
                        { text: " " },
                        { text: "8 ", dim: true },
                        { text: "e2e/card.spec.js:91:1 › the filename stays inside the card at 200% text size" },
                        { text: " (226ms)", dim: true },
                    ],
                    "",
                    [
                        { text: "  8 passed", color: "green" },
                        { text: " (5.2s)", dim: true },
                    ],
                ]
            },
            {
                input: "npm run typecheck",
                description: "Check Vue and TypeScript types.",
                output: [
                    "> typecheck",
                    "> vue-tsc --noEmit",
                ]
            }
        ]
    },
    {
        application: "FullBio",
        name: "Full Bio (TypeScript/React)",
        locales: ["en", "es"],
        downloadFormats: ["pdf", "docx", "json", "xml", "md"],
        output: '<FullBio slug="rsotolongo" :locale="selectedLocale" />',
        commands: [
            {
                input: "npm run start",
                description: "Simulate starting the development server.",
                output: [
                    "> full-bio@0.0.0 start",
                    "> vite",
                    "",
                    [
                        { text: "  " },
                        { text: "VITE", color: "green", bold: true },
                        { text: " v8.4.1", color: "green" },
                        { text: "  " },
                        { text: "ready in ", dim: true },
                        { text: "311", bold: true },
                        { text: " ms" },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  " },
                        { text: "Local", bold: true },
                        { text: ":   " },
                        { text: "http://localhost:", color: "cyan" },
                        { text: "4200", color: "cyan", bold: true },
                        { text: "/", color: "cyan" },
                    ],
                    [
                        { text: "  ", dim: true },
                        { text: "➜", dim: true, color: "green" },
                        { text: "  ", dim: true },
                        { text: "Network", dim: true, bold: true },
                        { text: ": use ", dim: true },
                        { text: "--host", bold: true },
                        { text: " to expose", dim: true },
                    ],
                ],
                instructions: [
                    "showResultDialog = true",
                ]
            },
            {
                input: "npm run build",
                description: "Type-check and build the production bundle.",
                output: [
                    "> full-bio@0.0.0 build",
                    "> tsc -p tsconfig.app.json --noEmit && vite build",
                    "",
                    [
                        { text: "vite v8.4.1 ", color: "cyan" },
                        { text: "building client environment for production...", color: "green" },
                    ],
                    "transforming...",
                    [
                        { text: "✓", color: "green" },
                        { text: " 29 modules transformed." },
                    ],
                    "rendering chunks...",
                    "computing gzip size...",
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "index.html                         ", color: "green" },
                        { text: "  0.50 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.31 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "index-DIeskAPX.css                 ", color: "magenta" },
                        { text: "  0.16 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.15 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "profileResponse.en-f8nahbqf.js     ", color: "cyan" },
                        { text: " 42.87 kB", bold: true, dim: true },
                        { text: " │ gzip: 12.02 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "profileResponse.es-DAuL2NcN.js     ", color: "cyan" },
                        { text: " 47.28 kB", bold: true, dim: true },
                        { text: " │ gzip: 12.88 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "main-bO7Z_8I1.js                   ", color: "cyan" },
                        { text: "235.59 kB", bold: true, dim: true },
                        { text: " │ gzip: 73.88 kB", dim: true },
                    ],
                    "",
                    [
                        { text: "✓ built in 236ms", color: "green" },
                    ],
                ]
            },
            {
                input: "npm run preview",
                description: "Simulate serving the production bundle.",
                output: [
                    "> full-bio@0.0.0 preview",
                    "> vite preview",
                    "",
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  " },
                        { text: "Local", bold: true },
                        { text: ":   " },
                        { text: "http://localhost:", color: "cyan" },
                        { text: "4173", color: "cyan", bold: true },
                        { text: "/", color: "cyan" },
                    ],
                    [
                        { text: "  ", dim: true },
                        { text: "➜", dim: true, color: "green" },
                        { text: "  ", dim: true },
                        { text: "Network", dim: true, bold: true },
                        { text: ": use ", dim: true },
                        { text: "--host", bold: true },
                        { text: " to expose", dim: true },
                    ],
                ],
                instructions: [
                    "showResultDialog = true",
                ]
            },
            {
                input: "npm run format",
                description: "Format project files with Prettier.",
                output: [
                    "> full-bio@0.0.0 format",
                    "> prettier --write .",
                    "",
                    [
                        { text: ".prettierrc", color: "muted" },
                        { text: " 23ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/resume.spec.ts", color: "muted" },
                        { text: " 67ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/tsconfig.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "eslint.config.js", color: "muted" },
                        { text: " 7ms (unchanged)" },
                    ],
                    [
                        { text: "index.html", color: "muted" },
                        { text: " 20ms (unchanged)" },
                    ],
                    [
                        { text: "package.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "playwright.config.ts", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 47ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/Bio.test.tsx", color: "muted" },
                        { text: " 25ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/Bio.tsx", color: "muted" },
                        { text: " 14ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/ResumeHeader.tsx", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/ResumeSection.tsx", color: "muted" },
                        { text: " 7ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/sections.tsx", color: "muted" },
                        { text: " 48ms (unchanged)" },
                    ],
                    [
                        { text: "src/data/profileResponse.en.d.ts", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "src/data/profileResponse.es.d.ts", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "src/full-bio-element.test.ts", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "src/full-bio-element.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/main.ts", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-fallbacks.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-format.test.ts", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-format.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-service.test.ts", color: "muted" },
                        { text: " 8ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-service.ts", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/use-profile.ts", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/styles/bio.css", color: "muted" },
                        { text: " 30ms (unchanged)" },
                    ],
                    [
                        { text: "src/styles/document.css", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "src/testing/profile-fixture.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/translation/translations.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.app.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.node.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "vite.config.ts", color: "muted" },
                        { text: " 8ms (unchanged)" },
                    ],
                ]
            },
            {
                input: "npm run format:check",
                description: "Check project formatting with Prettier.",
                output: [
                    "> full-bio@0.0.0 format:check",
                    "> prettier --check .",
                    "",
                    "Checking formatting...",
                    "All matched files use Prettier code style!",
                ]
            },
            {
                input: "npm run lint",
                description: "Check code with ESLint.",
                output: [
                    "> full-bio@0.0.0 lint",
                    "> eslint . --max-warnings 0",
                ]
            },
            {
                input: "npm run typecheck",
                description: "Type-check the app, tooling and e2e sources.",
                output: [
                    "> full-bio@0.0.0 typecheck",
                    "> tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit && tsc -p e2e/tsconfig.json",
                ]
            },
            {
                input: "npm run test",
                description: "Run the FullBio unit tests.",
                output: [
                    "> full-bio@0.0.0 test",
                    "> vitest run",
                    "",
                    [
                        { text: " RUN ", bold: true, color: "black", background: "cyan" },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: "./RS.ResumeApps/FullBio", color: "muted" },
                    ],
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "4 passed", bold: true, color: "green" },
                        { text: " (4)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "28 passed", bold: true, color: "green" },
                        { text: " (28)", color: "muted" },
                    ],
                    "   Start at  {{time24}}",
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 2.40s" },
                        { text: " (environment 83%, tests 9%, import 6%, transform 1%, worker 1%)", dim: true },
                    ],
                ]
            },
            {
                input: "npm run test:e2e",
                description: "Run the FullBio end-to-end tests.",
                output: [
                    "> full-bio@0.0.0 test:e2e",
                    "> playwright test",
                    "",
                    "Running 6 tests using 1 worker",
                    "",
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  1 e2e/resume.spec.ts:9:3 › renders every section accessibly at 1280px (2.2s)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  2 e2e/resume.spec.ts:9:3 › renders every section accessibly at 320px (1.3s)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  3 e2e/resume.spec.ts:55:1 › uses the profile photo as the favicon (147ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  4 e2e/resume.spec.ts:66:1 › renders the live profile from the API (126ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  5 e2e/resume.spec.ts:102:1 › logs the API failure and shows the bundled profile (192ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  6 e2e/resume.spec.ts:114:1 › reloads the profile when the locale attribute changes (272ms)" }],
                    "",
                    [{ text: "  " }, { text: "6 passed", color: "green", bold: true }, { text: " (8.5s)", color: "muted" }],
                ]
            }
        ]
    },
    {
        application: "LinkedInProfile",
        name: "LinkedIn Profile (C#/.NET)",
        commands: [
            {
                input: "dotnet build",
                description: "Build the LinkedInProfile solution.",
                output: [
                    "Restore complete (3.0s)",
                    [
                        { text: "  LinkedInProfile.Domain " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (9.6s) → src/LinkedInProfile.Domain/bin/Debug/net11.0/LinkedInProfile.Domain.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Application " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.5s) → src/LinkedInProfile.Application/bin/Debug/net11.0/LinkedInProfile.Application.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Infrastructure " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.5s) → src/LinkedInProfile.Infrastructure/bin/Debug/net11.0/LinkedInProfile.Infrastructure.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Infrastructure.Postgres " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.4s) → src/LinkedInProfile.Infrastructure.Postgres/bin/Debug/net11.0/LinkedInProfile.Infrastructure.Postgres.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Infrastructure.SQLite " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.8s) → src/LinkedInProfile.Infrastructure.SQLite/bin/Debug/net11.0/LinkedInProfile.Infrastructure.SQLite.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Api " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (6.7s) → src/LinkedInProfile.Api/bin/Debug/net11.0/LinkedInProfile.Api.dll" },
                    ],
                    "",
                    [
                        { text: "Build " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " in 26.7s" },
                    ],
                ]
            },
            {
                input: "dotnet clean",
                description: "Remove build outputs.",
                output: [
                    [
                        { text: "Build " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " in 0.4s" },
                    ],
                ]
            },
            {
                input: "dotnet test",
                description: "Run the LinkedInProfile test command.",
                output: [
                    "Restore complete (0.3s)",
                    "",
                    [
                        { text: "Build " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " in 0.4s" },
                    ],
                ]
            }
        ]
    },
    {
        application: "LowLevel",
        name: "Low Level (x86-64 Assembly)",
        commands: [
            {
                input: "jwasm -win64 -Fo contact.obj contact_windows.asm",
                description: "Assemble the Windows x64 source into an object file.",
                output: [
                    "JWasm v2.21, Nov  8 2026, Masm-compatible assembler.",
                    "Portions Copyright (c) 1992-2002 Sybase, Inc. All Rights Reserved.",
                    "Source code is available under the Sybase Open Watcom Public License.",
                    "",
                    [
                        { text: "contact_windows.asm: 43 lines, 2 passes, 0 ms, " },
                        { text: "0 warnings, 0 errors", color: "green" },
                    ],
                ]
            },
            {
                input: "golink /console /entry _start contact.obj kernel32.dll",
                description: "Link the object file into a console executable.",
                output: [
                    "",
                    "GoLink.Exe Version 1.0.4.6  Copyright Jeremy Gordon 2002-2025   info@goprog.com",
                    "Output file: contact.exe",
                    "Format: X64   Size: 2,560 bytes",
                ]
            },
            {
                input: "contact",
                description: "Run the executable to print the contact card as JSON.",
                output: [
                    "{",
                    "    name: \"Ricardo Sotolongo\",",
                    "    email: \"rsotolongo@ricardosotolongo.com\",",
                    "    phone: \"+1 (786) 361-8810\",",
                    "    portfolio: \"https://github.com/rsotolongo\"",
                    "}",
                ]
            }
        ]
    },
    {
        application: "ShortBio",
        name: "Short Bio (TypeScript/Angular)",
        locales: ["en", "es"],
        downloadFormats: ["pdf", "docx", "json", "xml", "md"],
        output: '<ShortBio slug="rsotolongo" :locale="selectedLocale" />',
        commands: [
            {
                input: "ng serve",
                description: "Simulate starting the development server.",
                output: [
                    "❯ Building...",
                    "✔ Building...",
                    "Initial chunk files | Names              |  Raw size",
                    "main.js             | main               |  58.07 kB | ",
                    "chunk-VUJOFXKG.js   | -                  | 987 bytes | ",
                    "styles.css          | styles             | 413 bytes | ",
                    "",
                    "                    | Initial total      |  59.47 kB",
                    "",
                    "Lazy chunk files    | Names              |  Raw size",
                    "chunk-HAB5JGOM.js   | profileResponse-es |  28.02 kB | ",
                    "chunk-6PGDIXMJ.js   | profileResponse-en |  24.75 kB | ",
                    "",
                    "Application bundle generation complete. [1.607 seconds]",
                    "",
                    "Watch mode enabled. Watching for file changes...",
                    "NOTE: Raw file sizes do not reflect development server per-request transformations.",
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  " },
                        { text: "Local", bold: true },
                        { text: ":   " },
                        { text: "http://localhost:", color: "cyan" },
                        { text: "4200", color: "cyan", bold: true },
                        { text: "/", color: "cyan" },
                    ],
                ],
                instructions: [
                    "showResultDialog = true",
                ]
            },
            {
                input: "ng build",
                description: "Build the ShortBio production bundle.",
                output: [
                    "❯ Building...",
                    "✔ Building...",
                    "Initial chunk files | Names              |  Raw size | Estimated transfer size",
                    "main-BJ6WIJOD.js    | main               | 184.71 kB |                53.59 kB",
                    "chunk-2NFLSA4Y.js   | -                  | 449 bytes |               449 bytes",
                    "styles-YOIMXC3T.css | styles             | 228 bytes |               228 bytes",
                    "",
                    "                    | Initial total      | 185.39 kB |                54.26 kB",
                    "",
                    "Lazy chunk files    | Names              |  Raw size | Estimated transfer size",
                    "chunk-SAVTW3ZA.js   | profileResponse-es |  26.99 kB |                 7.78 kB",
                    "chunk-I27STHVW.js   | profileResponse-en |  23.72 kB |                 6.48 kB",
                    "",
                    "Application bundle generation complete. [9.884 seconds] - {{iso}}",
                    "",
                    "Output location: ./dist/ShortBio",
                ]
            },
            {
                input: "ng e2e",
                description: "Run the ShortBio end-to-end tests.",
                output: [
                    "Initial chunk files | Names              |  Raw size | Estimated transfer size",
                    "main-UFUJXB6P.js    | main               | 186.16 kB |                53.91 kB",
                    "chunk-2NFLSA4Y.js   | -                  | 449 bytes |               449 bytes",
                    "styles-YOIMXC3T.css | styles             | 228 bytes |               228 bytes",
                    "",
                    "                    | Initial total      | 186.84 kB |                54.59 kB",
                    "",
                    "Lazy chunk files    | Names              |  Raw size | Estimated transfer size",
                    "chunk-SAVTW3ZA.js   | profileResponse-es |  26.99 kB |                 7.78 kB",
                    "chunk-I27STHVW.js   | profileResponse-en |  23.72 kB |                 6.48 kB",
                    "",
                    "Application bundle generation complete. [1.807 seconds] - {{iso}}",
                    "",
                    "Watch mode enabled. Watching for file changes...",
                    "NOTE: Raw file sizes do not reflect development server per-request transformations.",
                    [{ text: "  " }, { text: "➜", color: "green" }, { text: "  Local:   http://localhost:4300/" }],
                    [{ text: "  " }, { text: "➜", color: "green" }, { text: "  press h + enter to show help" }],
                    "",
                    "Running 6 tests using 1 worker",
                    "",
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  1 e2e/resume.spec.ts:9:3 › renders the bundled profile accessibly at 1280px (979ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  2 e2e/resume.spec.ts:9:3 › renders the bundled profile accessibly at 320px (701ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  3 e2e/resume.spec.ts:50:1 › uses the profile photo as the favicon (164ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  4 e2e/resume.spec.ts:62:1 › prints on a single US Letter page (370ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  5 e2e/resume.spec.ts:72:1 › renders the live profile from the API (135ms)" }],
                    [{ text: "  " }, { text: "✓", color: "green" }, { text: "  6 e2e/resume.spec.ts:99:1 › logs the API failure and shows the bundled profile (180ms)" }],
                    "",
                    [{ text: "  " }, { text: "6 passed", color: "green", bold: true }, { text: " (8.5s)", color: "muted" }],
                ]
            },
            {
                input: "ng lint",
                description: "Lint the ShortBio sources.",
                output: [
                    "Linting \"ShortBio\"...",
                    "",
                    "All files pass linting.",
                ]
            },
            {
                input: "ng test",
                description: "Run the ShortBio unit tests.",
                output: [
                    "❯ Building...",
                    "✔ Building...",
                    "Application bundle generation complete. [1.822 seconds] - {{iso}}",
                    "",
                    " RUN  v5.1.2 ./RS.ResumeApps/ShortBio",
                    "",
                    " Test Files  6 passed (6)",
                    "      Tests  41 passed (41)",
                    "   Start at  {{time24}}",
                    "   Duration  2.56s (environment 71%, setup 22%, tests 4%, transform 2%, import 1%, worker 1%)",
                ]
            }
        ]
    }
]

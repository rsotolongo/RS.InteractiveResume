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
                    "found 0 vulnerabilities",
                ]
            },
            {
                input: "npm install",
                description: "Install npm dependencies.",
                output: [
                    "up to date, audited 210 packages in 1s",
                    "",
                    "46 packages are looking for funding",
                    "  run `npm fund` for details",
                    "",
                    "found 0 vulnerabilities",
                ]
            },
            {
                input: "npm run build",
                description: "Build the production bundle.",
                output: [
                    "> build",
                    "> vue-tsc --noEmit && vite build",
                    "",
                    [
                        { text: "vite v8.4.2 ", color: "cyan" },
                        { text: "building client environment for production...", color: "green" },
                    ],
                    "transforming...",
                    [
                        { text: "✓", color: "green" },
                        { text: " 2239 modules transformed." },
                    ],
                    "rendering chunks...",
                    "computing gzip size...",
                    [
                        { text: "dist/", dim: true },
                        { text: "index.html                   ", color: "green" },
                        { text: "  0.47 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.30 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "profile-CGyzPzF4.jpg  ", color: "green" },
                        { text: " 93.60 kB", bold: true, dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "index-BzewgLuC.css    ", color: "magenta" },
                        { text: "  6.41 kB", bold: true, dim: true },
                        { text: " │ gzip:  1.82 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "browser-DI-WbxeN.js   ", color: "cyan" },
                        { text: " 23.45 kB", bold: true, dim: true },
                        { text: " │ gzip:  8.85 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "index-DHuFqWYe.js     ", color: "cyan" },
                        { text: "170.03 kB", bold: true, dim: true },
                        { text: " │ gzip: 56.01 kB", dim: true },
                    ],
                    "",
                    [
                        { text: "✓ built in 779ms", color: "green" },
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
                    [
                        { text: "{{time}}", dim: true },
                        { text: " " },
                        { text: "[vite]", color: "cyan", bold: true },
                        { text: " " },
                        { text: "(client)", color: "muted", dim: true },
                        { text: " Re-optimizing dependencies because vite config has changed" },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "VITE", color: "green", bold: true },
                        { text: " v8.4.2", color: "green" },
                        { text: "  " },
                        { text: "ready in ", dim: true },
                        { text: "344", bold: true },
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
                        { text: "5173", color: "cyan", bold: true },
                        { text: "/", color: "cyan" },
                    ],
                    [
                        { text: "  ", dim: true },
                        { text: "➜", color: "green", dim: true },
                        { text: "  ", dim: true },
                        { text: "Network", bold: true, dim: true },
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
                        { text: "➜", color: "green", dim: true },
                        { text: "  ", dim: true },
                        { text: "Network", bold: true, dim: true },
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
                        { text: " RUN ", color: "black", background: "cyan", bold: true },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: ".", color: "muted" },
                    ],
                    "",
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "2 passed", color: "green", bold: true },
                        { text: " (2)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "11 passed", color: "green", bold: true },
                        { text: " (11)", color: "muted" },
                    ],
                    [
                        { text: "   Start at ", dim: true },
                        { text: " {{time24}}" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 727ms" },
                        { text: " (tests 63%, import 33%, transform 2%, worker 1%)", dim: true },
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
                        { text: " 27ms (unchanged)" },
                    ],
                    [
                        { text: "App.vue", color: "muted" },
                        { text: " 71ms (unchanged)" },
                    ],
                    [
                        { text: "data/profileResponse.en.d.ts", color: "muted" },
                        { text: " 64ms (unchanged)" },
                    ],
                    [
                        { text: "data/profileResponse.es.d.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/card.spec.js", color: "muted" },
                        { text: " 50ms (unchanged)" },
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
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 75ms (unchanged)" },
                    ],
                    [
                        { text: "scripts/test.js", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "services/profileService.ts", color: "muted" },
                        { text: " 87ms (unchanged)" },
                    ],
                    [
                        { text: "tests/generatedProfileResponse.test.js", color: "muted" },
                        { text: " 12ms (unchanged)" },
                    ],
                    [
                        { text: "tests/profileService.test.js", color: "muted" },
                        { text: " 16ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "vite.config.js", color: "muted" },
                        { text: " 5ms (unchanged)" },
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
                        { text: "vite v8.4.2 ", color: "cyan" },
                        { text: "building client environment for production...", color: "green" },
                    ],
                    "transforming...",
                    [
                        { text: "✓", color: "green" },
                        { text: " 2239 modules transformed." },
                    ],
                    "rendering chunks...",
                    "computing gzip size...",
                    [
                        { text: "dist/", dim: true },
                        { text: "index.html                   ", color: "green" },
                        { text: "  0.47 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.30 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "profile-CGyzPzF4.jpg  ", color: "green" },
                        { text: " 93.60 kB", bold: true, dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "index-BzewgLuC.css    ", color: "magenta" },
                        { text: "  6.41 kB", bold: true, dim: true },
                        { text: " │ gzip:  1.82 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "browser-DI-WbxeN.js   ", color: "cyan" },
                        { text: " 23.45 kB", bold: true, dim: true },
                        { text: " │ gzip:  8.85 kB", dim: true },
                    ],
                    [
                        { text: "dist/assets/", dim: true },
                        { text: "index-DHuFqWYe.js     ", color: "cyan" },
                        { text: "170.03 kB", bold: true, dim: true },
                        { text: " │ gzip: 56.01 kB", dim: true },
                    ],
                    "",
                    [
                        { text: "✓ built in 735ms", color: "green" },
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
                        { text: "9" },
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
                        { text: " Re-optimizing dependencies because vite config has changed" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "1 ", dim: true },
                        { text: "e2e/card.spec.js:5:3 › public card, keyboard and accessibility at 1280px" },
                        { text: " (1.4s)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "2 ", dim: true },
                        { text: "e2e/status.spec.js:11:3 › announces loading and Profile unavailable. in the same pre-existing live region" },
                        { text: " (1.5s)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "4 ", dim: true },
                        { text: "e2e/status.spec.js:11:3 › announces loading and Profile loaded. in the same pre-existing live region" },
                        { text: " (525ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "3 ", dim: true },
                        { text: "e2e/card.spec.js:5:3 › public card, keyboard and accessibility at 320px" },
                        { text: " (957ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "5 ", dim: true },
                        { text: "e2e/card.spec.js:48:1 › keeps the bundled card visible without rendering fallback controls or copy" },
                        { text: " (161ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "6 ", dim: true },
                        { text: "e2e/card.spec.js:62:1 › shows a live card with missing contact fields" },
                        { text: " (155ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "7 ", dim: true },
                        { text: "e2e/card.spec.js:71:1 › contact actions reflow at 200% zoom" },
                        { text: " (295ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "8 ", dim: true },
                        { text: "e2e/card.spec.js:93:1 › the filename stays inside the card at 200% text size" },
                        { text: " (246ms)", dim: true },
                    ],
                    [
                        { text: "[WebServer] {{time}}", dim: true },
                        { text: " " },
                        { text: "[vite]", color: "red", bold: true },
                        { text: " " },
                        { text: "http proxy error: /v1/profile/rsotolongo?locale=en", color: "red" },
                    ],
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "Error: connect ECONNREFUSED 127.0.0.1:61200" },
                    ],
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:2083:16)" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "9 ", dim: true },
                        { text: "e2e/card.spec.js:118:1 › uses the profile photo as the favicon" },
                        { text: " (171ms)", dim: true },
                    ],
                    "",
                    [
                        { text: "  9 passed", color: "green" },
                        { text: " (5.6s)", dim: true },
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
        application: "CandidateInference",
        name: "Candidate Inference (Prolog)",
        commands: [
            {
                input: "swipl idealCandidate.pl",
                description: "Infer the ideal candidate and print the contact profile as JSON.",
                output: [
                    "{",
                    "    \"name\":\"Ricardo Sotolongo\",",
                    "    \"email\":\"rsotolongo@ricardosotolongo.com\",",
                    "    \"phone\":\"+1 (786) 361-8810\",",
                    "    \"portfolio\":\"https://github.com/rsotolongo\"",
                    "}",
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
                    "",
                    [
                        { text: "  " },
                        { text: "VITE", color: "green", bold: true },
                        { text: " v8.4.2", color: "green" },
                        { text: "  " },
                        { text: "ready in ", dim: true },
                        { text: "573", bold: true },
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
                        { text: "➜", color: "green", dim: true },
                        { text: "  ", dim: true },
                        { text: "Network", bold: true, dim: true },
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
                        { text: "vite v8.4.2 ", color: "cyan" },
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
                        { text: "index.html                      ", color: "green" },
                        { text: "  0.50 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.31 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "index-DIeskAPX.css              ", color: "magenta" },
                        { text: "  0.16 kB", bold: true, dim: true },
                        { text: " │ gzip:  0.15 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "profileResponse.en-f8nahbqf.js  ", color: "cyan" },
                        { text: " 42.87 kB", bold: true, dim: true },
                        { text: " │ gzip: 12.02 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "profileResponse.es-DAuL2NcN.js  ", color: "cyan" },
                        { text: " 47.28 kB", bold: true, dim: true },
                        { text: " │ gzip: 12.88 kB", dim: true },
                    ],
                    [
                        { text: "dist/FullBio/browser/", dim: true },
                        { text: "main-7EhnqdRE.js                ", color: "cyan" },
                        { text: "235.58 kB", bold: true, dim: true },
                        { text: " │ gzip: 73.87 kB", dim: true },
                    ],
                    "",
                    [
                        { text: "✓ built in 294ms", color: "green" },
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
                        { text: "➜", color: "green", dim: true },
                        { text: "  ", dim: true },
                        { text: "Network", bold: true, dim: true },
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
                        { text: " 52ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/resume.spec.ts", color: "muted" },
                        { text: " 115ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/tsconfig.json", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "eslint.config.js", color: "muted" },
                        { text: " 9ms (unchanged)" },
                    ],
                    [
                        { text: "index.html", color: "muted" },
                        { text: " 35ms (unchanged)" },
                    ],
                    [
                        { text: "package.json", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "playwright.config.ts", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 126ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/Bio.test.tsx", color: "muted" },
                        { text: " 38ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/Bio.tsx", color: "muted" },
                        { text: " 20ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/ResumeHeader.tsx", color: "muted" },
                        { text: " 11ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/ResumeSection.tsx", color: "muted" },
                        { text: " 9ms (unchanged)" },
                    ],
                    [
                        { text: "src/components/sections.tsx", color: "muted" },
                        { text: " 68ms (unchanged)" },
                    ],
                    [
                        { text: "src/data/profileResponse.en.d.ts", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "src/data/profileResponse.es.d.ts", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "src/full-bio-element.test.ts", color: "muted" },
                        { text: " 7ms (unchanged)" },
                    ],
                    [
                        { text: "src/full-bio-element.ts", color: "muted" },
                        { text: " 7ms (unchanged)" },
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
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-format.ts", color: "muted" },
                        { text: " 9ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-service.test.ts", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile-service.ts", color: "muted" },
                        { text: " 14ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/profile.ts", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "src/profile/use-profile.ts", color: "muted" },
                        { text: " 7ms (unchanged)" },
                    ],
                    [
                        { text: "src/styles/bio.css", color: "muted" },
                        { text: " 40ms (unchanged)" },
                    ],
                    [
                        { text: "src/styles/document.css", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/testing/profile-fixture.ts", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "src/translation/translations.ts", color: "muted" },
                        { text: " 8ms (unchanged)" },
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
                        { text: " 7ms (unchanged)" },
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
                    "",
                    [
                        { text: " RUN ", color: "black", background: "cyan", bold: true },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: ".", color: "muted" },
                    ],
                    "",
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "4 passed", color: "green", bold: true },
                        { text: " (4)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "28 passed", color: "green", bold: true },
                        { text: " (28)", color: "muted" },
                    ],
                    [
                        { text: "   Start at ", dim: true },
                        { text: " {{time24}}" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 1.63s" },
                        { text: " (environment 82%, tests 13%, import 4%, transform 1%, worker 1%)", dim: true },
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
                    "",
                    [
                        { text: "Running ", dim: true },
                        { text: "6" },
                        { text: " tests using ", dim: true },
                        { text: "1" },
                        { text: " worker", dim: true },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "1 ", dim: true },
                        { text: "e2e/resume.spec.ts:9:3 › renders every section accessibly at 1280px" },
                        { text: " (2.1s)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "2 ", dim: true },
                        { text: "e2e/resume.spec.ts:9:3 › renders every section accessibly at 320px" },
                        { text: " (1.7s)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "3 ", dim: true },
                        { text: "e2e/resume.spec.ts:55:1 › uses the profile photo as the favicon" },
                        { text: " (152ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "4 ", dim: true },
                        { text: "e2e/resume.spec.ts:66:1 › renders the live profile from the API" },
                        { text: " (122ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "5 ", dim: true },
                        { text: "e2e/resume.spec.ts:102:1 › logs the API failure and shows the bundled profile" },
                        { text: " (185ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "6 ", dim: true },
                        { text: "e2e/resume.spec.ts:114:1 › reloads the profile when the locale attribute changes" },
                        { text: " (266ms)", dim: true },
                    ],
                    "",
                    [
                        { text: "  6 passed", color: "green" },
                        { text: " (8.4s)", dim: true },
                    ],
                ]
            }
        ]
    },
    {
        application: "GitHubRepositories",
        name: "GitHub Repositories (TypeScript/Fastify)",
        commands: [
            {
                input: "npm run dev",
                description: "Seed the Firestore emulator and start the API with file watching.",
                output: [
                    "> github-repositories@0.0.0 dev",
                    "> firebase emulators:exec --only firestore --project demo-github-repositories \"npm run seed && tsx watch src/server.ts\"",
                    "",
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Starting emulators: firestore" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Detected demo project ID \"demo-github-repositories\", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Cloud Firestore Emulator does not support multiple databases yet." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Did not find a Cloud Firestore rules file specified in a firebase.json config file." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " The emulator will default to allowing all reads and writes. Learn more about this option: https://firebase.google.com/docs/emulator-suite/install_and_configure#security_rules_configuration." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Firestore Emulator logging to " },
                        { text: "firestore-debug.log", bold: true },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator was started in standard edition." },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator UI websocket is running on 9150." },
                    ],
                    [
                        { text: "i ", color: "cyan", bold: true },
                        { text: " Running script: " },
                        { text: "npm run seed && tsx watch src/server.ts", bold: true },
                    ],
                    "",
                    "> github-repositories@0.0.0 seed",
                    "> bash terraform/seed-firestore.sh",
                    "",
                    "Seeded 3 screenshot documents, removed 0 others.",
                    "{\"level\":30,\"time\":{{epoch}},\"pid\":496333,\"hostname\":\"localhost\",\"msg\":\"Server listening at http://127.0.0.1:61350\"}",
                    "{\"level\":30,\"time\":{{epoch}},\"pid\":496333,\"hostname\":\"localhost\",\"msg\":\"Server listening at http://192.168.1.10:61350\"}",
                    "{\"level\":30,\"time\":{{epoch}},\"pid\":496333,\"hostname\":\"localhost\",\"msg\":\"Server listening at http://172.17.0.1:61350\"}",
                    " ",
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Received SIGINT (Ctrl-C) for the first time. Starting a clean shutdown." },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Please wait for a clean shutdown or send the SIGINT (Ctrl-C) signal again to stop right now." },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Shutting down emulators." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Stopping Firestore Emulator" },
                    ],
                    [
                        { text: "⚠ ", color: "yellow", bold: true },
                        { text: " Script exited with signal: SIGINT" },
                    ],
                    [
                        { text: "i  hub:", color: "cyan", bold: true },
                        { text: " Stopping emulator hub" },
                    ],
                    [
                        { text: "i  logging:", color: "cyan", bold: true },
                        { text: " Stopping Logging Emulator" },
                    ],
                ]
            },
            {
                input: "npm run seed",
                description: "Replace the screenshots collection with the seed file.",
                output: []
            },
            {
                input: "npm run build",
                description: "Compile the TypeScript sources.",
                output: [
                    "> github-repositories@0.0.0 build",
                    "> tsc -p tsconfig.build.json",
                ]
            },
            {
                input: "npm run format",
                description: "Format project files with Prettier.",
                output: [
                    "> github-repositories@0.0.0 format",
                    "> prettier --write .",
                    "",
                    [
                        { text: ".prettierrc", color: "muted" },
                        { text: " 82ms (unchanged)" },
                    ],
                    [
                        { text: "data/screenshots.seed.json", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "eslint.config.js", color: "muted" },
                        { text: " 12ms (unchanged)" },
                    ],
                    [
                        { text: "firebase.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "package.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 79ms (unchanged)" },
                    ],
                    [
                        { text: "src/app.ts", color: "muted" },
                        { text: " 64ms (unchanged)" },
                    ],
                    [
                        { text: "src/config.ts", color: "muted" },
                        { text: " 21ms (unchanged)" },
                    ],
                    [
                        { text: "src/github/repository-source.ts", color: "muted" },
                        { text: " 23ms (unchanged)" },
                    ],
                    [
                        { text: "src/javascript/writer.ts", color: "muted" },
                        { text: " 24ms (unchanged)" },
                    ],
                    [
                        { text: "src/plugins/javascript-format.ts", color: "muted" },
                        { text: " 10ms (unchanged)" },
                    ],
                    [
                        { text: "src/plugins/problem-details.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/plugins/rate-limit.ts", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "src/plugins/request-log.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/plugins/security.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/routes/health.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/routes/repositories.ts", color: "muted" },
                        { text: " 8ms (unchanged)" },
                    ],
                    [
                        { text: "src/routes/screenshots.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/screenshots/firestore-manifest.ts", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/screenshots/manifest-source.ts", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "src/screenshots/registry.ts", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "src/server.ts", color: "muted" },
                        { text: " 7ms (unchanged)" },
                    ],
                    [
                        { text: "terraform/README.md", color: "muted" },
                        { text: " 90ms (unchanged)" },
                    ],
                    [
                        { text: "tests/app-shell.test.ts", color: "muted" },
                        { text: " 34ms (unchanged)" },
                    ],
                    [
                        { text: "tests/config.test.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "tests/firestore-manifest.test.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "tests/javascript-format.test.ts", color: "muted" },
                        { text: " 13ms (unchanged)" },
                    ],
                    [
                        { text: "tests/registry.test.ts", color: "muted" },
                        { text: " 8ms (unchanged)" },
                    ],
                    [
                        { text: "tests/repositories.test.ts", color: "muted" },
                        { text: " 82ms (unchanged)" },
                    ],
                    [
                        { text: "tests/repository-source.test.ts", color: "muted" },
                        { text: " 41ms (unchanged)" },
                    ],
                    [
                        { text: "tests/screenshots.test.ts", color: "muted" },
                        { text: " 9ms (unchanged)" },
                    ],
                    [
                        { text: "tests/seed-firestore.test.ts", color: "muted" },
                        { text: " 7ms (unchanged)" },
                    ],
                    [
                        { text: "tests/server-smoke.test.ts", color: "muted" },
                        { text: " 74ms (unchanged)" },
                    ],
                    [
                        { text: "tests/support/fakes.ts", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "tests/support/firestore.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "tests/support/workspace.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.build.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "vitest.config.ts", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                ]
            },
            {
                input: "npm run format:check",
                description: "Check the formatting with Prettier.",
                output: [
                    "> github-repositories@0.0.0 format:check",
                    "> prettier --check .",
                    "",
                    "Checking formatting...",
                    "All matched files use Prettier code style!",
                ]
            },
            {
                input: "npm run lint",
                description: "Lint the sources with ESLint.",
                output: [
                    "> github-repositories@0.0.0 lint",
                    "> eslint . --max-warnings 0",
                ]
            },
            {
                input: "npm run typecheck",
                description: "Type-check the project without emitting files.",
                output: [
                    "> github-repositories@0.0.0 typecheck",
                    "> tsc --noEmit",
                ]
            },
            {
                input: "npm run test",
                description: "Run the unit tests against the Firestore emulator.",
                output: [
                    "> github-repositories@0.0.0 test",
                    "> firebase emulators:exec --only firestore --project demo-github-repositories \"vitest run\"",
                    "",
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Starting emulators: firestore" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Detected demo project ID \"demo-github-repositories\", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Cloud Firestore Emulator does not support multiple databases yet." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Did not find a Cloud Firestore rules file specified in a firebase.json config file." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " The emulator will default to allowing all reads and writes. Learn more about this option: https://firebase.google.com/docs/emulator-suite/install_and_configure#security_rules_configuration." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Firestore Emulator logging to " },
                        { text: "firestore-debug.log", bold: true },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator was started in standard edition." },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator UI websocket is running on 9150." },
                    ],
                    [
                        { text: "i ", color: "cyan", bold: true },
                        { text: " Running script: " },
                        { text: "vitest run", bold: true },
                    ],
                    "",
                    [
                        { text: " RUN ", color: "black", background: "cyan", bold: true },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: ".", color: "muted" },
                    ],
                    "",
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "10 passed", color: "green", bold: true },
                        { text: " (10)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "125 passed", color: "green", bold: true },
                        { text: " (125)", color: "muted" },
                    ],
                    [
                        { text: "   Start at ", dim: true },
                        { text: " {{time24}}" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 7.82s" },
                        { text: " (tests 62%, import 35%, transform 2%, worker 1%)", dim: true },
                    ],
                    "",
                    [
                        { text: "    Isolate ", dim: true },
                        { text: " " },
                        { text: "10 workers spawned", color: "yellow" },
                        { text: " · ~137ms startup each (spawn + environment, per file)", dim: true },
                    ],
                    [
                        { text: "            ", dim: true },
                        { text: " " },
                        { text: "at least ~1.23s faster with ", dim: true },
                        { text: "isolate: false", color: "yellow" },
                        { text: " — reuses workers across files instead of one per file", dim: true },
                    ],
                    "",
                    [
                        { text: "✔ ", color: "green", bold: true },
                        { text: " Script exited successfully (code 0)" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Shutting down emulators." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Stopping Firestore Emulator" },
                    ],
                    [
                        { text: "i  hub:", color: "cyan", bold: true },
                        { text: " Stopping emulator hub" },
                    ],
                    [
                        { text: "i  logging:", color: "cyan", bold: true },
                        { text: " Stopping Logging Emulator" },
                    ],
                ]
            },
            {
                input: "npm run test:coverage",
                description: "Run the tests and report code coverage.",
                output: [
                    "> github-repositories@0.0.0 test:coverage",
                    "> firebase emulators:exec --only firestore --project demo-github-repositories \"vitest run --coverage\"",
                    "",
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Starting emulators: firestore" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Detected demo project ID \"demo-github-repositories\", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Cloud Firestore Emulator does not support multiple databases yet." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Did not find a Cloud Firestore rules file specified in a firebase.json config file." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " The emulator will default to allowing all reads and writes. Learn more about this option: https://firebase.google.com/docs/emulator-suite/install_and_configure#security_rules_configuration." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Firestore Emulator logging to " },
                        { text: "firestore-debug.log", bold: true },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator was started in standard edition." },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator UI websocket is running on 9150." },
                    ],
                    [
                        { text: "i ", color: "cyan", bold: true },
                        { text: " Running script: " },
                        { text: "vitest run --coverage", bold: true },
                    ],
                    "",
                    [
                        { text: " RUN ", color: "black", background: "cyan", bold: true },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: ".", color: "muted" },
                    ],
                    [
                        { text: "      " },
                        { text: "Coverage enabled with ", dim: true },
                        { text: "v8", color: "yellow" },
                    ],
                    "",
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "10 passed", color: "green", bold: true },
                        { text: " (10)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "125 passed", color: "green", bold: true },
                        { text: " (125)", color: "muted" },
                    ],
                    [
                        { text: "   Start at ", dim: true },
                        { text: " {{time24}}" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 9.30s" },
                        { text: " (tests 62%, import 33%, worker 3%, transform 2%)", dim: true },
                    ],
                    "",
                    [
                        { text: "    Isolate ", dim: true },
                        { text: " " },
                        { text: "10 workers spawned", color: "yellow" },
                        { text: " · ~143ms startup each (spawn + environment, per file)", dim: true },
                    ],
                    [
                        { text: "            ", dim: true },
                        { text: " " },
                        { text: "at least ~1.29s faster with ", dim: true },
                        { text: "isolate: false", color: "yellow" },
                        { text: " — reuses workers across files instead of one per file", dim: true },
                    ],
                    "",
                    [
                        { text: " % ", color: "blue" },
                        { text: "Coverage report from ", dim: true },
                        { text: "v8", color: "yellow" },
                    ],
                    "-------------------|---------|----------|---------|---------|-------------------",
                    "File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s ",
                    "-------------------|---------|----------|---------|---------|-------------------",
                    [
                        { text: "All files         ", color: "green", bold: true },
                        { text: " | " },
                        { text: "  99.64", color: "green", bold: true },
                        { text: " | " },
                        { text: "   96.15", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "  99.64", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "red", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src              ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    90.9", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  config.ts       ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    87.5", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "41               ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src/github       ", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "   97.22", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "red", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  ...ory-source.ts", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "   97.22", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "123              ", color: "red", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src/plugins      ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "   96.22", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  ...em-details.ts", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    92.3", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "19               ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  request-log.ts  ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    87.5", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "15               ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src/routes       ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    87.5", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  repositories.ts ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "      80", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "49,72            ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    "-------------------|---------|----------|---------|---------|-------------------",
                    "",
                    "=============================== Coverage summary ===============================",
                    [
                        { text: "Statements   : 99.64% ( 283/284 )", color: "green", bold: true },
                    ],
                    [
                        { text: "Branches     : 96.15% ( 150/156 )", color: "green", bold: true },
                    ],
                    [
                        { text: "Functions    : 100% ( 80/80 )", color: "green", bold: true },
                    ],
                    [
                        { text: "Lines        : 99.64% ( 277/278 )", color: "green", bold: true },
                    ],
                    "================================================================================",
                    [
                        { text: "✔ ", color: "green", bold: true },
                        { text: " Script exited successfully (code 0)" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Shutting down emulators." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Stopping Firestore Emulator" },
                    ],
                    [
                        { text: "i  hub:", color: "cyan", bold: true },
                        { text: " Stopping emulator hub" },
                    ],
                    [
                        { text: "i  logging:", color: "cyan", bold: true },
                        { text: " Stopping Logging Emulator" },
                    ],
                ]
            },
            {
                input: "npm run check",
                description: "Run lint, format check, type check and tests with coverage.",
                output: [
                    "> github-repositories@0.0.0 check",
                    "> npm run lint && npm run format:check && npm run typecheck && npm run test:coverage",
                    "",
                    "",
                    "> github-repositories@0.0.0 lint",
                    "> eslint . --max-warnings 0",
                    "",
                    "",
                    "> github-repositories@0.0.0 format:check",
                    "> prettier --check .",
                    "",
                    "Checking formatting...",
                    "All matched files use Prettier code style!",
                    "",
                    "> github-repositories@0.0.0 typecheck",
                    "> tsc --noEmit",
                    "",
                    "",
                    "> github-repositories@0.0.0 test:coverage",
                    "> firebase emulators:exec --only firestore --project demo-github-repositories \"vitest run --coverage\"",
                    "",
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Starting emulators: firestore" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Detected demo project ID \"demo-github-repositories\", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Cloud Firestore Emulator does not support multiple databases yet." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " Did not find a Cloud Firestore rules file specified in a firebase.json config file." },
                    ],
                    [
                        { text: "⚠  firestore:", color: "yellow", bold: true },
                        { text: " The emulator will default to allowing all reads and writes. Learn more about this option: https://firebase.google.com/docs/emulator-suite/install_and_configure#security_rules_configuration." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Firestore Emulator logging to " },
                        { text: "firestore-debug.log", bold: true },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator was started in standard edition." },
                    ],
                    [
                        { text: "✔  firestore:", color: "green", bold: true },
                        { text: " Firestore Emulator UI websocket is running on 9150." },
                    ],
                    [
                        { text: "i ", color: "cyan", bold: true },
                        { text: " Running script: " },
                        { text: "vitest run --coverage", bold: true },
                    ],
                    "",
                    [
                        { text: " RUN ", color: "black", background: "cyan", bold: true },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: ".", color: "muted" },
                    ],
                    [
                        { text: "      " },
                        { text: "Coverage enabled with ", dim: true },
                        { text: "v8", color: "yellow" },
                    ],
                    "",
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "10 passed", color: "green", bold: true },
                        { text: " (10)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "125 passed", color: "green", bold: true },
                        { text: " (125)", color: "muted" },
                    ],
                    [
                        { text: "   Start at ", dim: true },
                        { text: " {{time24}}" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 9.38s" },
                        { text: " (tests 62%, import 33%, worker 3%, transform 2%)", dim: true },
                    ],
                    "",
                    [
                        { text: "     Import ", dim: true },
                        { text: " " },
                        { text: "35 modules were evaluated 46 times", color: "yellow" },
                        { text: " · 2.43s total, 33% of tracked time", dim: true },
                    ],
                    [
                        { text: "            ", dim: true },
                        { text: " " },
                        { text: "~582ms faster with ", dim: true },
                        { text: "isolate: false", color: "yellow" },
                        { text: " — shared modules are evaluated once per worker instead of once per file", dim: true },
                    ],
                    [
                        { text: "            ", dim: true },
                        { text: " " },
                        { text: "learn more: https://vitest.dev/guide/improving-performance#test-isolation", dim: true },
                    ],
                    "",
                    [
                        { text: " % ", color: "blue" },
                        { text: "Coverage report from ", dim: true },
                        { text: "v8", color: "yellow" },
                    ],
                    "-------------------|---------|----------|---------|---------|-------------------",
                    "File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s ",
                    "-------------------|---------|----------|---------|---------|-------------------",
                    [
                        { text: "All files         ", color: "green", bold: true },
                        { text: " | " },
                        { text: "  99.64", color: "green", bold: true },
                        { text: " | " },
                        { text: "   96.15", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "  99.64", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "red", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src              ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    90.9", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  config.ts       ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    87.5", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "41               ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src/github       ", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "   97.22", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "red", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  ...ory-source.ts", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "   97.22", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "  98.57", color: "green", bold: true },
                        { text: " | " },
                        { text: "123              ", color: "red", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src/plugins      ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "   96.22", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  ...em-details.ts", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    92.3", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "19               ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  request-log.ts  ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    87.5", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "15               ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: " src/routes       ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    87.5", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "                 ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    [
                        { text: "  repositories.ts ", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "      80", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "    100", color: "green", bold: true },
                        { text: " | " },
                        { text: "49,72            ", color: "yellow", bold: true },
                        { text: " " },
                    ],
                    "-------------------|---------|----------|---------|---------|-------------------",
                    "",
                    "=============================== Coverage summary ===============================",
                    [
                        { text: "Statements   : 99.64% ( 283/284 )", color: "green", bold: true },
                    ],
                    [
                        { text: "Branches     : 96.15% ( 150/156 )", color: "green", bold: true },
                    ],
                    [
                        { text: "Functions    : 100% ( 80/80 )", color: "green", bold: true },
                    ],
                    [
                        { text: "Lines        : 99.64% ( 277/278 )", color: "green", bold: true },
                    ],
                    "================================================================================",
                    [
                        { text: "✔ ", color: "green", bold: true },
                        { text: " Script exited successfully (code 0)" },
                    ],
                    [
                        { text: "i  emulators:", color: "cyan", bold: true },
                        { text: " Shutting down emulators." },
                    ],
                    [
                        { text: "i  firestore:", color: "cyan", bold: true },
                        { text: " Stopping Firestore Emulator" },
                    ],
                    [
                        { text: "i  hub:", color: "cyan", bold: true },
                        { text: " Stopping emulator hub" },
                    ],
                    [
                        { text: "i  logging:", color: "cyan", bold: true },
                        { text: " Stopping Logging Emulator" },
                    ],
                ]
            },
            {
                input: "npm run dev:cloud",
                description: "Start the API with file watching against Firestore.",
                output: []
            },
            {
                input: "npm run start",
                description: "Start the built API.",
                output: []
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
            },
            {
                input: "jwasm -elf64 -Fo contact.o contact_linux.asm",
                description: "Assemble the Linux x64 source into an object file.",
                output: [
                    "JWasm v2.12pre, Dec  8 2026, Masm-compatible assembler.",
                    "Portions Copyright (c) 1992-2002 Sybase, Inc. All Rights Reserved.",
                    "Source code is available under the Sybase Open Watcom Public License.",
                    "",
                    [
                        { text: "contact_linux.asm: 27 lines, 2 passes, 110 ms, " },
                        { text: "0 warnings, 0 errors", color: "green" },
                    ],
                ]
            },
            {
                input: "ld -o contact contact.o",
                description: "Link the object file into a Linux executable.",
                output: []
            },
            {
                input: "./contact",
                description: "Run the executable to print the contact card as JSON.",
                output: [
                    "{",
                    "    name: \"Ricardo Sotolongo\",",
                    "    email: \"rsotolongo@ricardosotolongo.com\",",
                    "    phone: \"+1 (786) 361-8810\",",
                    "    portfolio: \"https://github.com/rsotolongo\"",
                    "}",
                ]
            },
            {
                input: "jwasm -elf64 -Fo contact.o contact_linux.asm && ld -o contact contact.o && ./contact",
                description: "Assemble, link and run the Linux executable in one step.",
                output: [
                    "JWasm v2.12pre, Dec  8 2026, Masm-compatible assembler.",
                    "Portions Copyright (c) 1992-2002 Sybase, Inc. All Rights Reserved.",
                    "Source code is available under the Sybase Open Watcom Public License.",
                    "",
                    [
                        { text: "contact_linux.asm: 27 lines, 2 passes, 110 ms, " },
                        { text: "0 warnings, 0 errors", color: "green" },
                    ],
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
        application: "MarkupUtils",
        name: "Markup Utils (C/Pascal/XSLT)",
        commands: [
            {
                input: "make",
                description: "Build the English and Spanish Full Bio CGI programs.",
                output: [
                    "mkdir -p build",
                    "cc -O2 -std=c11 -Wall -Wextra -Wpedantic -Wshadow -Wconversion -Werror -o build/embed tools/embed.c",
                    "build/embed xslt/full-bio.en.xslt > build/stylesheet.c",
                    "cc -O2 -std=c11 -Wall -Wextra -Wpedantic -Wshadow -Wconversion -Werror  -o build/full-bio-en src/full_bio_en.c build/stylesheet.c",
                    "build/embed xslt/full-bio.es.xslt pascal > build/stylesheet.pas",
                    "fpc -O2 -Mobjfpc -Sh -Sewn -vewn -Fubuild -FUbuild -FEbuild -obuild/full-bio-es src/full_bio_es.pas",
                    "Free Pascal Compiler version 3.2.2+dfsg-49 [2026/02/27] for x86_64",
                    "Copyright (c) 1993-2021 by Florian Klaempfl and others",
                    "Target OS: Linux for x86-64",
                    "Compiling src/full_bio_es.pas",
                    "Compiling ./build/stylesheet.pas",
                    "Linking build/full-bio-es",
                    "1468 lines compiled, 0.1 sec",
                ]
            },
            {
                input: "make test",
                description: "Run the stylesheet and schema tests.",
                output: [
                    "tests/run.sh build/full-bio-en xslt/full-bio.en.xslt tests/fixtures/full-bio-en.xml en",
                    "GET serves the stylesheet byte for byte",
                    "HEAD sends the headers only",
                    "A matching If-None-Match gets 304",
                    "A different If-None-Match gets the stylesheet",
                    "Other methods get a 405 problem document",
                    "The served stylesheet renders the sample XML",
                    "All checks passed",
                    "tests/run.sh build/full-bio-es xslt/full-bio.es.xslt tests/fixtures/full-bio-es.xml es",
                    "GET serves the stylesheet byte for byte",
                    "HEAD sends the headers only",
                    "A matching If-None-Match gets 304",
                    "A different If-None-Match gets the stylesheet",
                    "Other methods get a 405 problem document",
                    "The served stylesheet renders the sample XML",
                    "All checks passed",
                    "tests/run-xsd.sh src/full-bio.sh xsd/full-bio.xsd tests/fixtures/full-bio-en.xml tests/fixtures/full-bio-es.xml",
                    "GET serves the schema byte for byte",
                    "HEAD sends the headers only",
                    "A matching If-None-Match gets 304",
                    "A different If-None-Match gets the schema",
                    "Other methods get a 405 problem document",
                    "The served schema validates the sample XML",
                    "All checks passed",
                ]
            },
            {
                input: "make serve",
                description: "Build the Docker image and serve it locally.",
                output: [
                    "docker build -t markup-utils:build .",
                    "#0 building with \"default\" instance using docker driver",
                    "",
                    "#1 [internal] load build definition from Dockerfile",
                    "#1 transferring dockerfile: 740B done",
                    "#1 DONE 0.0s",
                    "",
                    "#2 [internal] load metadata for docker.io/library/debian:bookworm-slim",
                    "#2 DONE 0.0s",
                    "",
                    "#3 [internal] load metadata for docker.io/library/httpd:2.4-alpine",
                    "#3 DONE 0.2s",
                    "",
                    "#4 [internal] load .dockerignore",
                    "#4 transferring context: 124B done",
                    "#4 DONE 0.0s",
                    "",
                    "#5 [internal] load build context",
                    "#5 transferring context: 553B done",
                    "#5 DONE 0.0s",
                    "",
                    "#6 [build 1/8] FROM docker.io/library/debian:bookworm-slim@sha256:e67eeead736ff7bbe258ef088bff683635c561b1fcfefad0806c1df4ab49ce0e",
                    "#6 resolve docker.io/library/debian:bookworm-slim@sha256:e67eeead736ff7bbe258ef088bff683635c561b1fcfefad0806c1df4ab49ce0e 0.0s done",
                    "#6 DONE 0.0s",
                    "",
                    "#7 [stage-1 1/7] FROM docker.io/library/httpd:2.4-alpine@sha256:1552368e778f980c8efecc72dbe224ce3bdb6d79fa15c622bfd1f19ee0912cbc",
                    "#7 resolve docker.io/library/httpd:2.4-alpine@sha256:1552368e778f980c8efecc72dbe224ce3bdb6d79fa15c622bfd1f19ee0912cbc 0.0s done",
                    "#7 DONE 0.0s",
                    "",
                    "#8 [build 6/8] COPY src ./src",
                    "#8 CACHED",
                    "",
                    "#9 [stage-1 3/7] COPY httpd.conf /usr/local/apache2/conf/httpd.conf",
                    "#9 CACHED",
                    "",
                    "#10 [stage-1 6/7] COPY --chmod=755 src/full-bio.sh /usr/local/apache2/cgi-bin/full-bio",
                    "#10 CACHED",
                    "",
                    "#11 [stage-1 4/7] COPY htdocs/ /usr/local/apache2/htdocs/",
                    "#11 CACHED",
                    "",
                    "#12 [build 4/8] COPY Makefile ./",
                    "#12 CACHED",
                    "",
                    "#13 [build 7/8] COPY xslt ./xslt",
                    "#13 CACHED",
                    "",
                    "#14 [build 2/8] RUN apt-get update     && apt-get install --yes --no-install-recommends build-essential fp-compiler     && rm -rf /var/lib/apt/lists/*",
                    "#14 CACHED",
                    "",
                    "#15 [build 3/8] WORKDIR /src",
                    "#15 CACHED",
                    "",
                    "#16 [build 8/8] RUN make LDFLAGS=-static all",
                    "#16 CACHED",
                    "",
                    "#17 [build 5/8] COPY tools ./tools",
                    "#17 CACHED",
                    "",
                    "#18 [stage-1 5/7] COPY --from=build /src/build/full-bio-en /src/build/full-bio-es /usr/local/apache2/cgi-bin/",
                    "#18 CACHED",
                    "",
                    "#19 [stage-1 2/7] RUN apk add --no-cache bash",
                    "#19 CACHED",
                    "",
                    "#20 [stage-1 7/7] COPY xsd/full-bio.xsd /usr/local/apache2/xsd/full-bio.xsd",
                    "#20 CACHED",
                    "",
                    "#21 exporting to image",
                    "#21 exporting layers done",
                    "#21 exporting manifest sha256:bd9fdf7d71103a38edc3a62cb93e644d29d90eda9cc08c8dd865baa59d6ffebc done",
                    "#21 exporting config sha256:cca707c04cd6dc9fb9fb74e35e78ce3d04dce7c9a03fb14f4b046acc5f5bb84c done",
                    "#21 exporting attestation manifest sha256:a1b2f4e857015397979defffabaf687b25a183184d471acb98ee23df112a1817 done",
                    "#21 exporting manifest list sha256:07dd2e51c1a916718edbbc932838137b0df7e8bc52c33cc8a21fc06c995f5e79 done",
                    "#21 naming to docker.io/library/markup-utils:build done",
                    "#21 unpacking to docker.io/library/markup-utils:build done",
                    "#21 DONE 0.1s",
                    "docker run --rm -p 127.0.0.1:31451:8080 markup-utils:build",
                    "[Wed Dec 09 14:01:00.644741 2026] [mpm_event:notice] [pid 1:tid 1] AH00489: Apache/2.4.71 (Unix) configured -- resuming normal operations",
                    "[Wed Dec 09 14:01:00.644807 2026] [core:notice] [pid 1:tid 1] AH00094: Command line: 'httpd -D FOREGROUND'",
                    "[Wed Dec 09 14:01:24.079851 2026] [mpm_event:notice] [pid 1:tid 1] AH00492: caught SIGWINCH, shutting down gracefully",
                ]
            },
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
                        { text: "  GOMEMLIMIT is updated  {\"GOMEMLIMIT\":14342422118,\"previous\":9223372036854775807}" },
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
                        { text: "  http  enabling HTTP/3 listener  {\"addr\":\"127.0.0.1:31400\"}" },
                    ],
                    [
                        { text: "INFO", color: "cyan" },
                        { text: "  http  enabling HTTP/3 listener  {\"addr\":\"[::1]:31400\"}" },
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
            }
        ]
    },
    {
        application: "PortfolioLanding",
        name: "Portfolio Landing (JavaScript)",
        commands: [
            {
                input: "npm run format",
                description: "Format project files with Prettier.",
                output: [
                    "> format",
                    "> prettier --write .",
                    "",
                    [
                        { text: ".prettierrc.json", color: "muted" },
                        { text: " 31ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/landing.spec.js", color: "muted" },
                        { text: " 56ms (unchanged)" },
                    ],
                    [
                        { text: "eslint.config.js", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "index.html", color: "muted" },
                        { text: " 24ms (unchanged)" },
                    ],
                    [
                        { text: "package.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "playwright.config.js", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "portfolio-landing.js", color: "muted" },
                        { text: " 37ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 60ms (unchanged)" },
                    ],
                    [
                        { text: "scripts/serve.js", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                ]
            },
            {
                input: "npm run format:check",
                description: "Check the formatting with Prettier.",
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
                description: "Lint the sources with ESLint.",
                output: [
                    "> lint",
                    "> eslint . --max-warnings 0",
                ]
            },
            {
                input: "npm run serve",
                description: "Serve the landing page locally.",
                output: [
                    "> serve",
                    "> node scripts/serve.js",
                ]
            },
            {
                input: "npm run test:e2e",
                description: "Run the Playwright end-to-end tests.",
                output: [
                    "> test:e2e",
                    "> playwright test",
                    "",
                    "",
                    [
                        { text: "Running ", dim: true },
                        { text: "9" },
                        { text: " tests using ", dim: true },
                        { text: "1" },
                        { text: " worker", dim: true },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "1 ", dim: true },
                        { text: "e2e/landing.spec.js:37:1 › live repositories render as linked cards in two columns" },
                        { text: " (917ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "2 ", dim: true },
                        { text: "e2e/landing.spec.js:64:1 › the image link opens the repository without adding a keyboard stop" },
                        { text: " (128ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "3 ", dim: true },
                        { text: "e2e/landing.spec.js:79:3 › falls back to repositoriesResponse.js when the API fails" },
                        { text: " (134ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "4 ", dim: true },
                        { text: "e2e/landing.spec.js:79:3 › falls back to repositoriesResponse.js when the API returns an invalid payload" },
                        { text: " (191ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "5 ", dim: true },
                        { text: "e2e/landing.spec.js:91:1 › shows an alert when the API and the fallback both fail" },
                        { text: " (140ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "6 ", dim: true },
                        { text: "e2e/landing.spec.js:98:1 › a single column fits a 320px viewport" },
                        { text: " (140ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "7 ", dim: true },
                        { text: "e2e/landing.spec.js:110:1 › screenshots from the API host use the scheme of the configured API URL" },
                        { text: " (191ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "8 ", dim: true },
                        { text: "e2e/landing.spec.js:128:1 › the slug attribute selects the profile requested from the API" },
                        { text: " (169ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "9 ", dim: true },
                        { text: "e2e/landing.spec.js:143:1 › a missing slug shows an alert and makes no API request" },
                        { text: " (159ms)", dim: true },
                    ],
                    "",
                    [
                        { text: "  9 passed", color: "green" },
                        { text: " (3.4s)", dim: true },
                    ],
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
                    [
                        { text: "❯", color: "yellow" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "✔", color: "green" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "Initial chunk files", bold: true },
                        { text: " | ", dim: true },
                        { text: "Names", bold: true },
                        { text: "             " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "Raw size", bold: true },
                    ],
                    [
                        { text: "main.js", color: "green" },
                        { text: "            " },
                        { text: " | main", dim: true },
                        { text: "              " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "60.29 kB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    [
                        { text: "chunk-VUJOFXKG.js", color: "green" },
                        { text: "  " },
                        { text: " | -", dim: true },
                        { text: "                 " },
                        { text: " | ", dim: true },
                        { text: "987 bytes", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    [
                        { text: "styles.css", color: "green" },
                        { text: "         " },
                        { text: " | styles", dim: true },
                        { text: "            " },
                        { text: " | ", dim: true },
                        { text: "413 bytes", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    "",
                    [
                        { text: " ", bold: true },
                        { text: "                  " },
                        { text: " | ", dim: true },
                        { text: "Initial total", bold: true },
                        { text: "     " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "61.69 kB", bold: true },
                    ],
                    "",
                    [
                        { text: "Lazy chunk files", bold: true },
                        { text: "   " },
                        { text: " | ", dim: true },
                        { text: "Names", bold: true },
                        { text: "             " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "Raw size", bold: true },
                    ],
                    [
                        { text: "chunk-6452T663.js", color: "green" },
                        { text: "  " },
                        { text: " | profileResponse-es | ", dim: true },
                        { text: " " },
                        { text: "52.00 kB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    [
                        { text: "chunk-55WKRCKU.js", color: "green" },
                        { text: "  " },
                        { text: " | profileResponse-en | ", dim: true },
                        { text: " " },
                        { text: "46.34 kB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    "",
                    "Application bundle generation complete. [1.994 seconds] - {{iso}}",
                    "",
                    "Watch mode enabled. Watching for file changes...",
                    "NOTE: Raw file sizes do not reflect development server per-request transformations.",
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
                    [
                        { text: "❯", color: "yellow" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "✔", color: "green" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "Initial chunk files", bold: true },
                        { text: " | ", dim: true },
                        { text: "Names", bold: true },
                        { text: "             " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "Raw size", bold: true },
                        { text: " | ", dim: true },
                        { text: "Estimated transfer size", bold: true },
                    ],
                    [
                        { text: "main-2RFXG676.js", color: "green" },
                        { text: "   " },
                        { text: " | main", dim: true },
                        { text: "              " },
                        { text: " | ", dim: true },
                        { text: "186.82 kB", color: "cyan" },
                        { text: " | ", dim: true },
                        { text: "               " },
                        { text: "54.09 kB", color: "cyan" },
                    ],
                    [
                        { text: "chunk-2NFLSA4Y.js", color: "green" },
                        { text: "  " },
                        { text: " | -", dim: true },
                        { text: "                 " },
                        { text: " | ", dim: true },
                        { text: "449 bytes", color: "cyan" },
                        { text: " | ", dim: true },
                        { text: "              " },
                        { text: "449 bytes", color: "cyan" },
                    ],
                    [
                        { text: "styles-YOIMXC3T.css", color: "green" },
                        { text: " | styles", dim: true },
                        { text: "            " },
                        { text: " | ", dim: true },
                        { text: "228 bytes", color: "cyan" },
                        { text: " | ", dim: true },
                        { text: "              " },
                        { text: "228 bytes", color: "cyan" },
                    ],
                    "",
                    [
                        { text: " ", bold: true },
                        { text: "                  " },
                        { text: " | ", dim: true },
                        { text: "Initial total", bold: true },
                        { text: "     " },
                        { text: " | ", dim: true },
                        { text: "187.50 kB", bold: true },
                        { text: " | ", dim: true },
                        { text: "               " },
                        { text: "54.77 kB", bold: true },
                    ],
                    "",
                    [
                        { text: "Lazy chunk files", bold: true },
                        { text: "   " },
                        { text: " | ", dim: true },
                        { text: "Names", bold: true },
                        { text: "             " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "Raw size", bold: true },
                        { text: " | ", dim: true },
                        { text: "Estimated transfer size", bold: true },
                    ],
                    [
                        { text: "chunk-2FJWHTSU.js", color: "green" },
                        { text: "  " },
                        { text: " | profileResponse-es | ", dim: true },
                        { text: " " },
                        { text: "48.64 kB", color: "cyan" },
                        { text: " | ", dim: true },
                        { text: "               " },
                        { text: "11.12 kB", color: "cyan" },
                    ],
                    [
                        { text: "chunk-57V2YCZP.js", color: "green" },
                        { text: "  " },
                        { text: " | profileResponse-en | ", dim: true },
                        { text: " " },
                        { text: "42.98 kB", color: "cyan" },
                        { text: " | ", dim: true },
                        { text: "                " },
                        { text: "9.44 kB", color: "cyan" },
                    ],
                    "",
                    "Application bundle generation complete. [2.535 seconds] - {{iso}}",
                    "",
                    "Output location: dist/ShortBio",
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
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  Local:   http://localhost:4300/" },
                    ],
                    [
                        { text: "  " },
                        { text: "➜", color: "green" },
                        { text: "  press h + enter to show help" },
                    ],
                    "",
                    "Running 6 tests using 1 worker",
                    "",
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  1 e2e/resume.spec.ts:9:3 › renders the bundled profile accessibly at 1280px (979ms)" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  2 e2e/resume.spec.ts:9:3 › renders the bundled profile accessibly at 320px (701ms)" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  3 e2e/resume.spec.ts:50:1 › uses the profile photo as the favicon (164ms)" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  4 e2e/resume.spec.ts:62:1 › prints on a single US Letter page (370ms)" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  5 e2e/resume.spec.ts:72:1 › renders the live profile from the API (135ms)" },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  6 e2e/resume.spec.ts:99:1 › logs the API failure and shows the bundled profile (180ms)" },
                    ],
                    "",
                    [
                        { text: "  " },
                        { text: "6 passed", color: "green", bold: true },
                        { text: " (8.5s)", color: "muted" },
                    ],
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
                    [
                        { text: "❯", color: "yellow" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "✔", color: "green" },
                        { text: " Building..." },
                    ],
                    "Application bundle generation complete. [2.287 seconds] - {{iso}}",
                    "",
                    "",
                    [
                        { text: " RUN ", color: "black", background: "cyan", bold: true },
                        { text: " " },
                        { text: "v5.1.2 ", color: "cyan" },
                        { text: ".", color: "muted" },
                    ],
                    "",
                    "",
                    [
                        { text: " Test Files ", dim: true },
                        { text: " " },
                        { text: "6 passed", color: "green", bold: true },
                        { text: " (6)", color: "muted" },
                    ],
                    [
                        { text: "      Tests ", dim: true },
                        { text: " " },
                        { text: "42 passed", color: "green", bold: true },
                        { text: " (42)", color: "muted" },
                    ],
                    [
                        { text: "   Start at ", dim: true },
                        { text: " {{time24}}" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 2.22s" },
                        { text: " (environment 55%, setup 33%, tests 7%, transform 2%, import 2%, worker 1%)", dim: true },
                    ],
                ]
            },
            {
                input: "npm run watch",
                description: "Rebuild the development configuration on every change.",
                output: [
                    "> short-bio@0.0.0 watch",
                    "> ng build --watch --configuration development",
                    "",
                    [
                        { text: "❯", color: "yellow" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "✔", color: "green" },
                        { text: " Building..." },
                    ],
                    [
                        { text: "Initial chunk files", bold: true },
                        { text: " | ", dim: true },
                        { text: "Names", bold: true },
                        { text: "             " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "Raw size", bold: true },
                    ],
                    [
                        { text: "main.js", color: "green" },
                        { text: "            " },
                        { text: " | main", dim: true },
                        { text: "              " },
                        { text: " | ", dim: true },
                        { text: "  " },
                        { text: "1.28 MB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    [
                        { text: "chunk-GOMI4DH3.js", color: "green" },
                        { text: "  " },
                        { text: " | -", dim: true },
                        { text: "                 " },
                        { text: " | ", dim: true },
                        { text: "  " },
                        { text: "1.42 kB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    [
                        { text: "styles.css", color: "green" },
                        { text: "         " },
                        { text: " | styles", dim: true },
                        { text: "            " },
                        { text: " | ", dim: true },
                        { text: "413 bytes", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    "",
                    [
                        { text: " ", bold: true },
                        { text: "                  " },
                        { text: " | ", dim: true },
                        { text: "Initial total", bold: true },
                        { text: "     " },
                        { text: " | ", dim: true },
                        { text: "  " },
                        { text: "1.28 MB", bold: true },
                    ],
                    "",
                    [
                        { text: "Lazy chunk files", bold: true },
                        { text: "   " },
                        { text: " | ", dim: true },
                        { text: "Names", bold: true },
                        { text: "             " },
                        { text: " | ", dim: true },
                        { text: " " },
                        { text: "Raw size", bold: true },
                    ],
                    [
                        { text: "chunk-BLSKMTCL.js", color: "green" },
                        { text: "  " },
                        { text: " | profileResponse-es | ", dim: true },
                        { text: " " },
                        { text: "52.00 kB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    [
                        { text: "chunk-QIOKP3PX.js", color: "green" },
                        { text: "  " },
                        { text: " | profileResponse-en | ", dim: true },
                        { text: " " },
                        { text: "46.34 kB", color: "cyan" },
                        { text: " | ", dim: true },
                    ],
                    "",
                    "Application bundle generation complete. [2.090 seconds] - {{iso}}",
                    "",
                    "Watch mode enabled. Watching for file changes...",
                    "Output location: dist/ShortBio",
                ]
            },
            {
                input: "npm run format",
                description: "Format project files with Prettier.",
                output: [
                    "> short-bio@0.0.0 format",
                    "> prettier --write .",
                    "",
                    [
                        { text: ".prettierrc", color: "muted" },
                        { text: " 27ms (unchanged)" },
                    ],
                    [
                        { text: "angular.json", color: "muted" },
                        { text: " 13ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/resume.spec.ts", color: "muted" },
                        { text: " 140ms (unchanged)" },
                    ],
                    [
                        { text: "e2e/tsconfig.json", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "esbuild/generated-profile-response.mjs", color: "muted" },
                        { text: " 27ms (unchanged)" },
                    ],
                    [
                        { text: "eslint.config.js", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "package.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "playwright.config.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "proxy.conf.mjs", color: "muted" },
                        { text: " 24ms (unchanged)" },
                    ],
                    [
                        { text: "README.md", color: "muted" },
                        { text: " 55ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/app.config.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/bio/bio.css", color: "muted" },
                        { text: " 32ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/bio/bio.spec.ts", color: "muted" },
                        { text: " 36ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/bio/bio.ts", color: "muted" },
                        { text: " 103ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/education-section/education-section.spec.ts", color: "muted" },
                        { text: " 11ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/education-section/education-section.ts", color: "muted" },
                        { text: " 36ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/experience-section/experience-section.spec.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/experience-section/experience-section.ts", color: "muted" },
                        { text: " 37ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/profile/profile-fallbacks.ts", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/profile/profile-format.spec.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/profile/profile-format.ts", color: "muted" },
                        { text: " 5ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/profile/profile-service.spec.ts", color: "muted" },
                        { text: " 14ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/profile/profile-service.ts", color: "muted" },
                        { text: " 16ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/profile/profile.ts", color: "muted" },
                        { text: " 8ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/projects-section/projects-section.ts", color: "muted" },
                        { text: " 14ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/resume-header/resume-header.css", color: "muted" },
                        { text: " 4ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/resume-header/resume-header.ts", color: "muted" },
                        { text: " 13ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/resume-section/resume-section.css", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/resume-section/resume-section.ts", color: "muted" },
                        { text: " 6ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/skills-section/skills-section.ts", color: "muted" },
                        { text: " 12ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/summary-section/summary-section.ts", color: "muted" },
                        { text: " 9ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/translation/translation-service.spec.ts", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "src/app/translation/translation-service.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/data/profileResponse.en.d.ts", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "src/data/profileResponse.es.d.ts", color: "muted" },
                        { text: " 1ms (unchanged)" },
                    ],
                    [
                        { text: "src/index.html", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/main.ts", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/styles.css", color: "muted" },
                        { text: " 3ms (unchanged)" },
                    ],
                    [
                        { text: "src/testing/profile-fixture.ts", color: "muted" },
                        { text: " 9ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.app.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                    [
                        { text: "tsconfig.spec.json", color: "muted" },
                        { text: " 2ms (unchanged)" },
                    ],
                ]
            },
            {
                input: "npm run format:check",
                description: "Check the formatting with Prettier.",
                output: [
                    "> short-bio@0.0.0 format:check",
                    "> prettier --check .",
                    "",
                    "Checking formatting...",
                    "All matched files use Prettier code style!",
                ]
            },
            {
                input: "npm run typecheck",
                description: "Type-check the project without emitting files.",
                output: [
                    "> short-bio@0.0.0 typecheck",
                    "> tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.spec.json --noEmit && tsc -p e2e/tsconfig.json",
                ]
            },
            {
                input: "npm run test:e2e",
                description: "Run the Playwright end-to-end tests.",
                output: [
                    "> short-bio@0.0.0 test:e2e",
                    "> playwright test",
                    "",
                    "",
                    [
                        { text: "Running ", dim: true },
                        { text: "6" },
                        { text: " tests using ", dim: true },
                        { text: "1" },
                        { text: " worker", dim: true },
                    ],
                    "",
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "{{time}}", color: "yellow", bold: true, dim: true },
                        { text: " [vite] ", color: "yellow", bold: true },
                        { text: "(client)", color: "yellow", bold: true, dim: true },
                        { text: " ", color: "yellow", bold: true },
                        { text: "[console.warn] ", color: "yellow", bold: true, dim: true },
                        { text: "short_bio_profile_request_failed { kind: \"server\", status: 503, durationMs: 31 }", color: "yellow", bold: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "1 ", dim: true },
                        { text: "e2e/resume.spec.ts:9:3 › renders the bundled profile accessibly at 1280px" },
                        { text: " (1.3s)", dim: true },
                    ],
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "{{time}}", color: "yellow", bold: true, dim: true },
                        { text: " [vite] ", color: "yellow", bold: true },
                        { text: "(client)", color: "yellow", bold: true, dim: true },
                        { text: " ", color: "yellow", bold: true },
                        { text: "[console.warn] ", color: "yellow", bold: true, dim: true },
                        { text: "short_bio_profile_request_failed { kind: \"server\", status: 503, durationMs: 7 }", color: "yellow", bold: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "2 ", dim: true },
                        { text: "e2e/resume.spec.ts:9:3 › renders the bundled profile accessibly at 320px" },
                        { text: " (940ms)", dim: true },
                    ],
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "{{time}}", color: "yellow", bold: true, dim: true },
                        { text: " [vite] ", color: "yellow", bold: true },
                        { text: "(client)", color: "yellow", bold: true, dim: true },
                        { text: " ", color: "yellow", bold: true },
                        { text: "[console.warn] ", color: "yellow", bold: true, dim: true },
                        { text: "short_bio_profile_request_failed { kind: \"server\", status: 503, durationMs: 17 }", color: "yellow", bold: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "3 ", dim: true },
                        { text: "e2e/resume.spec.ts:50:1 › uses the profile photo as the favicon" },
                        { text: " (195ms)", dim: true },
                    ],
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "{{time}}", color: "yellow", bold: true, dim: true },
                        { text: " [vite] ", color: "yellow", bold: true },
                        { text: "(client)", color: "yellow", bold: true, dim: true },
                        { text: " ", color: "yellow", bold: true },
                        { text: "[console.warn] ", color: "yellow", bold: true, dim: true },
                        { text: "short_bio_profile_request_failed { kind: \"server\", status: 503, durationMs: 7 }", color: "yellow", bold: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "4 ", dim: true },
                        { text: "e2e/resume.spec.ts:62:1 › prints on a single US Letter page" },
                        { text: " (222ms)", dim: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "5 ", dim: true },
                        { text: "e2e/resume.spec.ts:72:1 › renders the live profile from the API" },
                        { text: " (159ms)", dim: true },
                    ],
                    [
                        { text: "[WebServer] ", dim: true },
                        { text: "{{time}}", color: "yellow", bold: true, dim: true },
                        { text: " [vite] ", color: "yellow", bold: true },
                        { text: "(client)", color: "yellow", bold: true, dim: true },
                        { text: " ", color: "yellow", bold: true },
                        { text: "[console.warn] ", color: "yellow", bold: true, dim: true },
                        { text: "short_bio_profile_request_failed { kind: \"server\", status: 503, durationMs: 8 }", color: "yellow", bold: true },
                    ],
                    [
                        { text: "  " },
                        { text: "✓", color: "green" },
                        { text: "  " },
                        { text: "6 ", dim: true },
                        { text: "e2e/resume.spec.ts:99:1 › logs the API failure and shows the bundled profile" },
                        { text: " (209ms)", dim: true },
                    ],
                    "",
                    [
                        { text: "  6 passed", color: "green" },
                        { text: " (7.9s)", dim: true },
                    ],
                ]
            }
        ]
    }
]

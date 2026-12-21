// Per-command capture rules. Anything not listed here is run as typed, from the application's folder.
//   keep    : leave the stored output alone (needs keys, servers, a GUI or tools this machine lacks)
//   serve   : start it, stop it once `until` appears in the output
//   capture : the command actually run, when the typed one cannot run here (output keeps the typed one)
//   args    : appended while capturing and stripped from the output again
export const links = [
  'BusinessCard/node_modules',
  'FullBio/node_modules',
  'ShortBio/node_modules',
  'PortfolioLanding/node_modules',
  'GitHubRepositories/node_modules',
  'ExperienceComparer/node_modules',
  'DevToolsComponents/node_modules',
]

const slow = { timeoutMs: 900000 }
const dotnet = {
  args: ' -tl:on',
  strip: ' -tl:on',
  blankBefore: /^Build (succeeded|failed)/,
  keep: /Restore (complete|failed)|\b(succeeded|failed)\b|Build (succeeded|failed)|\b(warning|error)\b/,
}
const maven = {
  ...slow,
  keep: /^\[(INFO|WARNING|ERROR)\] ./,
  drop: [
    /auto-discovered prefixes/,
    /Could not transfer metadata/,
    /argLine set to/,
    /^\[INFO\] Download/,
  ],
}
const python = { linux: { copy: true, activate: '.venv/bin/activate' } }
const inPlace = { linux: {} }
const shims = { linux: { shims: 'jwasm() { jwasm.exe "$@"; }\npython() { python3 "$@"; }' } }

export const rules = {
  'DevTools::lazbuild --ws=gtk2 -B DevTools.lpi': { mode: 'keep' },
  'DevTools::lazbuild --ws=qt5 -B DevTools.lpi': { mode: 'keep' },
  'DevTools::./DevTools': { mode: 'keep' },
  'ExperienceComparer::npm run embed': { mode: 'keep' },
  'GitHubRepositories::npm run dev': { mode: 'keep' },
  'GitHubRepositories::npm run dev:cloud': { mode: 'keep' },
  'GitHubRepositories::npm run seed': { mode: 'keep' },
  'GitHubRepositories::npm run start': { mode: 'keep' },
  'GitHubRepositories::npm audit': { mode: 'keep' },
  'LinkedInProfile::dotnet build LinkedInProfile.slnx': { ...slow, ...dotnet },
  'LinkedInProfile::dotnet clean LinkedInProfile.slnx': dotnet,
  'LowLevel::ld -o contact contact.o': inPlace,
  'LowLevel::./contact': inPlace,
  'LowLevel::python verify_output.py ./contact': shims,
  'LowLevel::jwasm -elf64 -Fo contact.o contact_linux.asm && ld -o contact contact.o && ./contact':
    shims,
  'LowLevel::contact': { capture: '.\\contact.exe' },
  'LinkedInProfile::dotnet test LinkedInProfile.slnx': { mode: 'keep' },
  'MarkupUtils::make': { mode: 'keep' },
  'MarkupUtils::make test': { mode: 'keep' },
  'MarkupUtils::make serve': { mode: 'keep' },
  'SkillsCatalog::./mvnw verify': { ...maven, capture: '.\\mvnw.cmd verify' },
  'SkillsCatalog::java -jar target/skills-catalog.jar': {
    mode: 'serve',
    until: /Started \w+ in/,
    timeoutMs: 120000,
  },
  'SkillsSummarizer::python3 -m venv .venv': { linux: { copy: true } },
  'SkillsSummarizer::.venv/bin/python -m pip install -r requirements-dev.txt': {
    ...slow,
    ...python,
  },
  'SkillsSummarizer::.venv/bin/python -m app.evaluate': python,
  'SkillsSummarizer::ruff format --check .': python,
  'SkillsSummarizer::ruff check .': python,
  'SkillsSummarizer::mypy': python,
  'SkillsSummarizer::pytest': python,
  'AllContracts::python -B -m unittest discover -s .': shims,
  'AllContracts::python -B check.py --help': shims,
  'AllContracts::python -B openapi.py contracts': shims,
  'EvidenceCollector::python -B -m unittest discover -s .': shims,
  'EvidenceCollector::docker compose -f compose.yaml up -d': {
    before: ['docker compose -f compose.yaml pull --quiet'],
    timeoutMs: 900000,
  },
  'EvidenceCollector::python -B smoke.py': {
    background: {
      command: 'dotnet run --project src/LinkedInProfile.Api',
      cwd: 'LinkedInProfile',
      ready: /Now listening on: http:\/\/127\.0\.0\.1:61250/,
      timeoutMs: 180000,
      env: {
        ASPNETCORE_ENVIRONMENT: 'Development',
        ASPNETCORE_URLS: 'http://127.0.0.1:61250',
        OTEL_EXPORTER_OTLP_ENDPOINT: 'http://127.0.0.1:14318',
        OTEL_EXPORTER_OTLP_PROTOCOL: 'http/protobuf',
        OTEL_METRIC_EXPORT_INTERVAL: '1000',
      },
    },
  },
  'SkillsSummarizer::.venv/bin/python -m uvicorn app.main:create_app --factory --env-file .env.local --port 61750':
    { mode: 'keep' },
  'AppsContent::caddy run --config Caddyfile.local --adapter caddyfile': { mode: 'keep' },
  'AppsContent::composer install': { before: ['composer install'], timeoutMs: 900000 },
  'AppsContent::php artisan serve': { mode: 'serve', until: /Server running on/, timeoutMs: 30000 },
  'ExperienceComparer::caddy run --config Caddyfile.local --adapter caddyfile': { mode: 'keep' },
  'MarkupUtils::caddy run --config Caddyfile.local --adapter caddyfile': { mode: 'keep' },
  'SkillsCatalog::caddy run --config Caddyfile.local --adapter caddyfile': { mode: 'keep' },
  'PortfolioLanding::npm run dev': {
    mode: 'serve',
    until: /node scripts\/serve\.js/,
    timeoutMs: 8000,
  },
}

export const generatedFiles = [
  /\.dll$/,
  /^contact(\.o|\.obj|\.exe)?$/,
  /^\.env(\.local)?$/,
  /^target\//,
  /^\.venv\//,
  /^timings\.csv$/,
]

const server = {
  mode: 'serve',
  until: /Local:|localhost:\d+|127\.0\.0\.1:\d+|ready in|Ready in|Listening|listening/,
  timeoutMs: 90000,
}

export const ruleFor = (app, input) =>
  rules[`${app}::${input}`] ??
  (/^(npm run (dev|preview|start)|ng serve)$/.test(input) ? server : {})

export const allowedEmails = ['rsotolongo@ricardosotolongo.com', 'info@goprog.com']

const interactions = [
    {
        application: "BusinessCard",
        commands: [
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
                        { text: "C:/Projects/RS.ResumeApps/BusinessCard", color: "muted" },
                    ],
                    "",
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
                        { text: "   Start at ", dim: true },
                        { text: " 12:22:46" },
                    ],
                    [
                        { text: "   Duration ", dim: true },
                        { text: " 849ms" },
                        { text: " (tests 59%, import 31%, transform 8%, worker 1%)", dim: true },
                    ],
                ]
            }
        ]
    },
    {
        application: "LinkedInProfile",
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
                        { text: " (9.6s) → src\\LinkedInProfile.Domain\\bin\\Debug\\net11.0\\LinkedInProfile.Domain.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Application " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.5s) → src\\LinkedInProfile.Application\\bin\\Debug\\net11.0\\LinkedInProfile.Application.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Infrastructure " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.5s) → src\\LinkedInProfile.Infrastructure\\bin\\Debug\\net11.0\\LinkedInProfile.Infrastructure.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Infrastructure.Postgres " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.4s) → src\\LinkedInProfile.Infrastructure.Postgres\\bin\\Debug\\net11.0\\LinkedInProfile.Infrastructure.Postgres.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Infrastructure.SQLite " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (2.8s) → src\\LinkedInProfile.Infrastructure.SQLite\\bin\\Debug\\net11.0\\LinkedInProfile.Infrastructure.SQLite.dll" },
                    ],
                    [
                        { text: "  LinkedInProfile.Api " },
                        { text: "net11.0", color: "cyan", bold: true },
                        { text: " " },
                        { text: "succeeded", color: "green", bold: true },
                        { text: " (6.7s) → src\\LinkedInProfile.Api\\bin\\Debug\\net11.0\\LinkedInProfile.Api.dll" },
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
    }
]

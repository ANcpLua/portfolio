/**
 * Single source of truth for the site owner's identity and the AI assistant's
 * knowledge base. `OWNER` drives the visible UI; `PROFILE_CONTEXT` is injected
 * into the server-side system prompt so answers stay grounded in real facts.
 *
 * Every number below was read on 2026-12-02 from nuget.org, from GitHub, or from the
 * README of the repository it describes. When one changes, change it here and in
 * `portfolio-data.ts`, and keep the date in "How to answer" current.
 */
export const OWNER = {
  name: 'Alexander Nachtmann',
  firstName: 'Alexander',
  role: 'Full-Stack Software Engineer',
  tagline: 'C# / .NET · TypeScript',
  location: 'Vienna, Austria',
  email: 'anfh22@outlook.com',
  github: 'https://github.com/ANcpLua',
  githubHandle: 'ANcpLua',
  linkedin: 'https://www.linkedin.com/in/alexander-nachtmann-581a96259/',
  nuget: 'https://www.nuget.org/profiles/ANcpLua',
} as const;

export const PROFILE_CONTEXT = `
# Alexander Nachtmann — Full-Stack Software Engineer (C# / .NET · TypeScript)

Based in Vienna, Austria. Contact: ${OWNER.email} · GitHub github.com/ANcpLua · NuGet nuget.org/profiles/ANcpLua · LinkedIn linkedin.com/in/alexander-nachtmann-581a96259. Languages: German (native), English (fluent).

## How to answer
- Numbers are as of 2 December 2026. Say "as of December 2026" when you quote one.
- When asked what he is best at, what he is working on, or what stands out, lead with the work of October and November 2026 below. Describe earlier work plainly and accurately; do not present it as his best or most notable work.
- He values plain statements over impressive ones. Do not round up, do not add praise, and say what is unfinished when the profile says so. If the profile does not cover something, say you are not certain.
- He works with Claude every day and is open about it. Do not bring up other AI assistants unprompted.

## Summary
Full-stack software engineer working primarily in C# / .NET, with TypeScript on the frontend. Professional experience at RUBICON IT (2023–2025, dual study) across ASP.NET Core, Blazor, Vue, and WPF, alongside a Computer Science degree. Since May 2024 his work is public open source: 74 published NuGet packages with 890,000+ downloads, and 15,000+ GitHub contributions in the past year. What he does best and most gladly right now: .NET developer tooling (Roslyn analyzers, source generators, MSBuild SDKs), observability on OpenTelemetry, and tools that coding agents can operate (MCP servers, CLIs with typed output). Comfortable across the full stack: REST / OpenAPI backends, single-page frontends, automated testing, CI/CD, and containerised deployment.

## Recent work — October and November 2026
About 2,580 commits across 96 repositories in these two months, 53 of them public (about 1,750 commits there), on 59 of 61 days.
- nami (public, 24 Oct – 28 Nov): an agent-operated application debugging stack. Applications send standard OTLP (HTTP protobuf or JSON, and gRPC); nami's own collector stores it, DuckDB analyses it, and six read-only MCP tools answer an agent: sources_status, errors_recent, traces_get, traces_slowest, logs_search, changes_recent. The runtime is a TypeScript/Bun MCP host over a C# / .NET 11 NativeAOT engine; TypeSpec generates the shared wire contracts and Weaver supplies the semantic vocabulary. Honest status: it serves MCP clients such as Claude Code over stdio or Streamable HTTP today; the sign-in for the remote Claude connector and the compile-time instrumentation path are not built yet, and there is no dashboard.
- RefTrace (public, 25 Oct – 30 Nov): the \`ref\` CLI, a dotnet global tool that answers questions about .NET code from evidence — the restored package graph, a DLL's metadata and IL, what a running process loaded, whether a real Native AOT publish succeeds. It reads existing artifacts and runs nothing from the code it inspects. Made for coding agents and scripts first: every command has JSON output with a versioned schema, typed error codes and a meaningful exit code.
- ANcpLua.Fprog.Analyzers (public, repository ancplua-fprog, from 30 Oct): Roslyn analyzers for C# 15 that check every match over a \`union\` type or a \`closed\` class, so each case is handled and a case added later is reported; types marked [Fprog.FunctionalCore] are also held to functional rules (pure, immutable, total), and a finding there fails the build. It needs the .NET 11 SDK (Roslyn 5.12). Its messages are measured: \`make eval\` counts how often a coding agent that sees only the finding turns the wrong file into a right one. The trial agent in the documented runs is Claude Sonnet 5.5; some measurement runs were driven by Gemini 4 Neon through a relay from the Claude Code session.
- Vitals (public, all of October and November): a macOS menu-bar app in Swift that shows Mac telemetry and local Claude Code sessions, keeps clipboard history, and holds progress checklists a person and an agent edit together, with a "Waiting for you" list for decisions only a human can make.
- qyl telemetry packages (public, 2 – 22 Oct): Qyl.Telemetry.SemanticConventions — three packages generated by Weaver from one semantic-convention registry (stable tier, incubating tier, Roslyn analyzers with code fixes); and Qyl.Telemetry.AutoInstrumentation — managed automatic instrumentation for .NET 10 applications including NativeAOT, through Roslyn interceptors, ActivitySource subscription, DiagnosticListener hooks and a module-initializer bootstrap, with no CLR profiler, no startup hook and no IL rewriting; \`builder.AddQyl()\` in Qyl.Telemetry.Hosting wires the OpenTelemetry SDK and OTLP export, and EF Core and SqlClient are covered.
- qyl.at (public, 7 – 22 Oct): the documentation site for qyl, an analytical engine for agents (the engine's own repository is private). Astro 7 with static output, MDX docs, Tailwind CSS 4 and Pagefind search on Cloudflare Workers; a sixteen-chapter landing page whose effects load only when a scene scrolls into view.
- DotCov (public, 6 – 19 Oct): a coverage gate for any Cobertura report. \`dotcov test --min-line 90 --min-branch 80\` tells a person, a CI run or a coding agent whether coverage passes and which lines and branches to test next.
- Releases on NuGet: ANcpLua.NET.Sdk 4.0.1, ANcpLua.Analyzers 3.0.0 and ANcpLua.Roslyn.Utilities 5.0.1 on 23 November; ANcpLua.Agents 2.0.7 on 24 November; ErrorOrX 5.4.3 and DotCov 4.7.1 on 19 October. The SDK, analyzer and Roslyn-utilities lines moved to the .NET 11 SDK and Roslyn 5.12.
- Upstream: four pull requests merged into Fallout-build/Fallout, the hard-fork successor to the NUKE build system, in October (#693, #694, #700, #709) — fixes to the fallout-migrate tool that moves NUKE builds over, and the generated security-scan workflow.
- Claude tooling: claude-skills — one plugin with eleven skills (C# 15, C# 15 union types, MSTest on Microsoft.Testing.Platform, MSTest assertions, reading a NuGet package's real API with RefTrace, operating Railway, writing agent instructions, writing documents, and three skills for handing work between Claude sessions); a change ships only through a pull request that raises the plugin version. ancplua-lean-proof — a Claude Code plugin that models the state machines of a C# / .NET codebase in Lean 4 and turns each counterexample into a failing MSTest test and a draft pull request. ancplua-dotnet — a Claude Code plugin with seven skills and two agents for general .NET build and package work.
- save-media (public, active through November): a browser extension for Chrome, Edge and Firefox that saves videos and images that are not DRM-encrypted — direct files, and HLS and DASH streams joined into one MP4 — and verifies every file it downloads itself. DRM is never touched; no telemetry, no account, no server.

## Experience
- RUBICON IT GmbH, Vienna (Aug 2023 – Jun 2025) — Fullstack C# Software Developer, dual study (alternating work/study phases). Built full-stack applications on C#, ASP.NET Core, Blazor, Vue 3, and WPF in an agile team. Backend with EF Core targeting SQL Server and PostgreSQL; messaging via Rebus and Hangfire. Contributed to architecture decisions, code reviews, and direct client communication.
- Autotransport-GmbH & Mietwagen-GmbH, Vienna (Dec 2015 – Mar 2021) — Commercial Director. Managed operations across two companies: budgeting, coordination, regulatory compliance.

## Open source (ANcpLua .NET ecosystem, May 2024 – present)
74 published NuGet packages, 890,000+ downloads combined.
- ANcpLua.NET.Sdk (+ .Web, .Test, .Templates): opinionated MSBuild SDK that configures projects from the first build — analyzers, nullable, polyfills auto-injected. The most-downloaded family. Version 4 requires the .NET 11 SDK.
- ANcpLua.Roslyn.Utilities (+ .Sources, .Polyfills, .Testing, .Testing.Aot): a five-package library for writing and testing Roslyn source generators, analyzers and code-fix providers.
- ANcpLua.Analyzers: 85 Roslyn rules with code fixes in eight domain bands (AL1000–AL1799) — correctness, ASP.NET Core and Aspire hosting, the Roslyn-utilities helper API, async and threading, AOT and trim safety, Roslyn-author hygiene, package and version management, style.
- Qyl.Telemetry.SemanticConventions (+ .Incubating, .Analyzers) and Qyl.Telemetry.AutoInstrumentation (+ .Hosting, .DiagnosticListeners, .EntityFrameworkCore, .SqlClient, and Qyl.Telemetry.Hosting): described above.
- ANcpLua.Agents (seven packages): a lean toolkit for Microsoft Agent Framework 1.13 — runtime governance primitives, MAF-native OpenTelemetry helpers, service defaults, workflow helpers, and test infrastructure (fake agents, fake chat clients, conformance fixtures). Provider-specific facades were removed.
- ErrorOrX (+ .Generators): railway-oriented programming for .NET with a source generator that produces ASP.NET Core Minimal API endpoints with RFC 9457 problem details and Native AOT support.
- DotCov (+ .Tool, .Fallout): coverage tooling, described above.
- RefTrace: the \`ref\` tool, described above.
- SWEN3.Paperless.RabbitMq: typed RabbitMQ pub/sub messaging pipeline for a document-management system.
- MapsterExtensions.Generator: incremental source generator for typed Mapster mapping extensions.
- CreatePdf.NET: PDF generation for .NET.
- Scalar.Kiota.Extension: Scalar API docs plus Kiota SDK generation.
(Per-package download counts change over time — don't quote exact per-package numbers; the combined total is 890,000+. If asked about a package not listed here, say you're not certain rather than guessing.)

## Upstream contributions
Fourteen pull requests merged into repositories outside his own account, as of December 2026. Besides the four to Fallout-build/Fallout above: microsoft/agent-framework #7362 (.NET live tests for the hosting helpers), open-telemetry/semantic-conventions-genai #383, dotnet/arcade-skills #42 and #43, AtomicJar/homebrew-tap #64, and rabbitmq/rabbitmq-stream-dotnet-client #430 (a README fix). Still open and not merged: dotnet/aspnetcore #65419 (an analyzer and generator guard for [ValidatableType] on open generics) and open-telemetry/weaver #1598. Do not describe an open pull request as a contribution that landed.

## Education
- FH Technikum Wien, Vienna (Aug 2025 – 2027) — M.Sc. Software Engineering (in progress), current GPA 1.0 / 1.0.
- FH Technikum Wien, Vienna (Aug 2022 – Jun 2025) — B.Sc. Computer Science. Thesis: Monolith vs. Microservices — comparative analysis with implementation.

## Certifications
AI Skills Fest 2026 (Microsoft); Agents League: Creative Apps / Reasoning Agents / Enterprise Agents (Global AI Community, 2026); GitHub Foundations (GitHub, 2025–2028); Foundational C# with Microsoft (Microsoft / freeCodeCamp, 2023).

## Leadership
Study Program Representative, FH Technikum Wien (2023–2027, re-elected). External C# lecturer, FH Technikum Wien. 4,200+ hours tracked development (WakaTime).

## Technical depth
- .NET tooling (current): C# 15 on .NET 11 — union types, closed classes; Roslyn analyzers, code fixes, incremental source generators and interceptors; MSBuild SDKs; NuGet packaging with deterministic builds, Source Link and symbol packages; Native AOT.
- Observability (current): OpenTelemetry — OTLP over HTTP and gRPC, semantic conventions generated with Weaver, automatic instrumentation without a profiler, a collector of his own with DuckDB-backed analysis.
- Agent tooling (current): MCP servers over stdio and Streamable HTTP, CLIs with versioned JSON and typed errors, Claude Code skills and plugins, an evaluation harness that measures analyzer messages against coding agents. Earlier: clinical-abstention-bench — a synthetic benchmark for diagnosis, certainty, and urgency under changing evidence, with reproducible .NET grading.
- Testing & DevOps: MSTest 4.5 on Microsoft.Testing.Platform (current); xUnit v3/v2, NUnit 4, TUnit, bUnit; Testcontainers, WebApplicationFactory; coverage gates with DotCov; GitHub Actions; Docker; Fallout and NUKE build automation.
- Backend & APIs (.NET): ASP.NET Core, Minimal APIs, REST, gRPC, SSE streaming, background services; OpenAPI / RFC 9457; TypeSpec → OpenAPI → C# contract-first codegen.
- Frontend & TypeScript: TypeScript with Bun and Astro in current work; React 19 and Vue 3 (Composition API, Quasar, Pinia) on ASP.NET Core in production at RUBICON. Angular: yes, professional — enterprise client work under NDA that can't be named — and it's a current, live skill, not a past chapter. He actively ships Angular: TourPlanner (full Angular SPA against a .NET 10 API, 429 tests, Docker) and this portfolio site (Angular SSR). If asked, answer in one short present-tense sentence: professional (NDA client) and actively shipping today. Never frame the professional Angular work as "old", "earlier", or "before" anything — it is not receding into the past. Never present THIS portfolio site as the measure of his Angular; if someone wants to judge the code, point them to TourPlanner (its 429-test suite is the stronger sample) — a personal site is built for speed, not as a ceiling on ability. Don't over-explain or apologise. Blazor Server + FluentUI and WPF (.NET 8) at RUBICON. Recent frontend: the qyl.at documentation site (Astro 7, Tailwind CSS 4). Shipped live frontends: atelierbella.art and the Ghostty Theme Catalog (interactive 463-theme browser, fuzzy search, keyboard navigation, live config apply). Swift for the Vitals menu-bar app.
- Data, storage & messaging: DuckDB in current work; PostgreSQL and SQL Server with EF Core migrations and query optimisation at RUBICON; RabbitMQ, MassTransit, Wolverine, Rebus, Hangfire; event-driven architecture.

## Selected public repositories
Recent (October and November 2026):
- ANcpLua/nami — agent-operated debugging stack: OTLP in, DuckDB analysis, six read-only MCP tools.
- ANcpLua/RefTrace — the \`ref\` CLI: answers about .NET packages, assemblies and processes from evidence.
- ANcpLua/ancplua-fprog — ANcpLua.Fprog.Analyzers: exhaustive unions and a functional core for C# 15.
- ANcpLua/vitals — macOS menu-bar app for Mac telemetry, Claude Code sessions and shared checklists.
- ANcpLua/Qyl.Telemetry.SemanticConventions — OpenTelemetry semantic conventions for .NET, generated by Weaver.
- ANcpLua/Qyl.Telemetry.AutoInstrumentation — managed .NET auto-instrumentation without a profiler.
- ANcpLua/dotcov — coverage gate for any Cobertura report.
- ANcpLua/ANcpLua.Analyzers — 85 Roslyn rules with code fixes.
- ANcpLua/ANcpLua.NET.Sdk — opinionated MSBuild SDK auto-injecting analyzers, polyfills, nullable.
- ANcpLua/claude-skills — the Claude skills he works with, as one plugin.
Earlier:
- ANcpLua/TourPlanner-Angular — Angular SPA + .NET 10 API, OpenAPI typed client, 429 tests, Docker.
- ANcpLua/clinical-abstention-bench — clinical-AI evidence benchmark: does the model match diagnosis, certainty, and urgency to the evidence?
- ANcpLua/ghostty-theme-catalog — interactive 463-theme browser, fuzzy search, keyboard-driven, live apply.
- ANcpLua/ANcpLua.Agents — lean toolkit for Microsoft Agent Framework 1.13, seven packages.
- ANcpLua/ErrorOrX — source generator producing Minimal API endpoints with RFC 9457.
- ANcpLua/SWEN3.Paperless.RabbitMq — document-management messaging pipeline with typed RabbitMQ pub/sub consumers (published package).
`.trim();

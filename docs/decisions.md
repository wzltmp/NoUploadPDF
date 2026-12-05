# NoUploadPDF decision records

## 1. Process files in the visitor’s browser

**Question.** Where should a visitor’s documents be processed?

**Decision.** Read, transform and export every file in the visitor’s browser. Keep inputs, intermediate results
and output local through download.

**Why.** Asha can merge bank statements without sharing them with a service. Skipping uploads and downloads
to a processing server saves transfer time. The host serves the app without paying to process or store each job,
which helps it fit Vercel’s free Hobby plan.

**What it costs.** The visitor’s device supplies the computing power, and a browser tab has limited memory.
Large jobs can be slow or exceed that memory. Supporting heavier jobs may eventually require a server.
Revisit this record and the privacy requirement before considering that change.

## 2. Share the tool registry, page shell and PDF engine

**Question.** Which parts of the eleven tools should be shared?

**Decision.** Use one [tool registry](../src/lib/tools.ts) for the home-page cards and tool pages.
Use one shared shell for the page layout and common controls. Run PDF operations through one engine in a Web Worker,
following the [engine instructions](../src/lib/pdf-engine/AGENTS.md).

**Why.** A tool’s name and availability stay consistent wherever it appears. Visitors learn the file controls once.
The worker performs expensive PDF operations while the browser’s main thread remains available for interaction.

**What it costs.** A change to the shell can affect every tool. The shell and worker must exchange inputs, results
and errors through messages. Each new operation must fit that boundary and the device’s memory limits.

## 3. Review every change through a pull request

**Question.** How does a change reach the main branch?

**Decision.** Put every change through a pull request. Before merging, require passing continuous integration (CI)
and a Vercel preview of the proposed revision.

**Why.** The [CI workflow](../.github/workflows/ci.yml) checks lint, types and the production build.
The preview lets a reviewer try the changed revision in a browser before it reaches visitors.

**What it costs.** Even a small change waits for checks and a preview build. Previews consume deployment capacity
on the Hobby plan, and someone must maintain the CI workflow and preview integration.

## 4. Give each tool a permanent address

**Question.** What happens to a tool’s address when its display name changes?

**Decision.** Assign each tool a unique, fixed `slug` in the [tool registry](../src/lib/tools.ts).
Use that value for its home-page link and its route at `/tools/<slug>`. Edit the display name independently.

**Why.** Visitors can return to a bookmark or follow a shared link after a tool is renamed.

**What it costs.** Each new tool needs its own slug. Once published, that slug is reserved for the same tool.

## 5. Give the tool list priority on the home page

**Question.** How much of the first screen should the introduction occupy?

**Decision.** Keep the introduction short enough for all eleven tool links to fit alongside it on the first screen.

**Why.** Seeing actions like Merge PDFs and Sign PDF tells a new visitor what the site does and where to start.

**What it costs.** Each new tool calls for another check that the full list still fits.

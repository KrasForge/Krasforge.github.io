---
title: Home
description: Ilja Krasnjanski, Berlin. Systems and security research, from static analysis and developer-targeting malware research to microkernels and real-time audio hardware. Open to Security Research, Detection Engineering and Systems Engineering roles.
head:
  - tag: title
    content: Ilja Krasnjanski — Systems & Security Research
template: splash
eyebrow: Berlin · Systems & Security Research
availability: Open to Security Research, Detection Engineering, and Systems Engineering roles (Berlin / EU remote).
hero:
  title: Ilja Krasnjanski
  tagline: I build systems and study how they fail—from static analysis and developer-targeting malware research to isolated microkernels and real-time audio hardware. Speaking at CARO Workshop 2027 (Brussels) on static triage of AI-editor recruitment lures.
  actions:
    - text: Security Research
      link: '#security-research'
    - text: Download CV
      link: __BASE_PATH__/cv.pdf
    - text: Email me
      link: mailto:ikey168@proton.me
    - text: GitHub
      link: https://github.com/KrasForge
---

## Security Research

<div class="q-feature">
  <p class="q-feature-label">Featured talk</p>
  <p class="q-feature-title"><a href="https://caro2027.org/programme/">Before the Agent Opens the Folder: Static Triage of AI-Editor Recruitment Lures</a></p>
  <p class="q-feature-meta">Talk · CARO Workshop 2027 · Brussels · 9–11 March 2027</p>
  <p class="q-feature-desc">How recruitment lures reach developers through the configuration an editor or coding agent acts on when a folder is opened, and what static triage can catch before anything runs.</p>
</div>

<div class="q-cards">
  <a class="q-card" href="__SERIES_PATH__/">
    <span class="q-card-title">UNK_DeadDrop &amp; PolinRider Investigation</span>
    <span class="q-card-meta">Blog series · 24 parts · 2026</span>
    <span class="q-card-desc">Developer-targeted recruitment malware followed from three phishing emails through delivery, collection, infrastructure, personas and attribution, and on to PolinRider, a separate operation.</span>
  </a>
  <a class="q-card" href="https://github.com/KrasForge/unk-scanner">
    <span class="q-card-title">unk-scanner</span>
    <span class="q-card-meta">Security · JavaScript · 33 YARA rules</span>
    <span class="q-card-desc">A static scanner that parses JavaScript without executing it, recovers obfuscated strings for review and checks the configuration that runs when a folder is opened. It ships with 33 experimental YARA rules and inert fixtures for defensive analysis of developer-targeting lures.</span>
  </a>
</div>

<div class="q-papers">
  <p class="q-papers-label">Selected preprints</p>
  <ul>
    <li><a href="__BASE_PATH__/papers/Paper-01-I-Overview.pdf">UNK_DeadDrop: An Overview of a Recruitment-Malware Operation Against Software Developers, from Target Harvesting to Cash-Out</a> <span>Preprint · 2026</span></li>
    <li><a href="__BASE_PATH__/papers/Paper-09-IX-Static-Detection.pdf">Static Detection of Developer-Targeted Lures: String Recovery, Configuration-Initiated Execution and the Limits of Source Scanning</a> <span>Preprint · 2026</span></li>
  </ul>
  <p class="q-papers-all"><a href="__BASE_PATH__/papers/">View all 9 preprints →</a></p>
</div>

## Projects

- [Praxis](https://github.com/KrasForge/Praxis)

  Systems & agents · Python

  A sandboxed execution kernel that separates exit codes from verified results. Runs native programs, shell commands, and AI agents inside confined workers behind an authority-filtered MCP bridge, blocking commits until output passes verification.

- [Laplace](https://github.com/KrasForge/Laplace)

  Systems & reverse engineering · C · x86-64

  A time-traveling debugger built as an x86-64 microkernel: journals nondeterministic inputs between persistent keyframes so the whole machine rewinds byte-exact (1.04–1.33× KVM overhead). Runs unmodified Linux binaries with anti-debug transparency, driven backward from stock gdb or an AI agent over MCP.

- [Tessera](https://github.com/KrasForge/Tessera)

  Systems & real-time audio · C · AArch64 · Rust

  A bare-metal multicore AArch64 audio runtime where every DSP plugin is an MMU-isolated, W^X EL0 process admitted against a mixed-criticality temporal contract and enforced by the hardware timer. Refuses unschedulable graphs up front, contains crashing or spinning plugins without dropping frames, and ships an allocation-free C/Rust no_std DSP SDK.

- [RADIAN](https://github.com/KrasForge/Radian)

  Audio hardware & FPGA · VHDL · KiCad

  Computed, not recorded: a polyphonic 2D physical-modeling synthesizer in structural VHDL solving a CFL-clamped nonlinear wave equation in Q1.23 fixed point (270 ns compute latency, playable over MIDI/CV). Verified bit-exact across 31 GHDL testbenches with Verilator audio renders, plus routed 6-layer Artix-7 and panel boards in KiCad 10.

- [Charta](https://github.com/KrasForge/Charta)

  Systems & graphics · C++17 · OpenGL

  From paper to playable: a C++17/OpenGL engine that turns OpenStreetMap/GeoJSON, SVG floor plans, and photos of hand-drawn dungeons into navigable 3D worlds. Built around a headless, std-only simulation core, an archetype/SoA ECS (benchmarked to 1M entities), a solvability checker, and digest-verified rewind and rollback netcode—powering Doodlebound on desktop and Android.

- [Noesis](https://github.com/KrasForge/Noesis)

  Evidence & agents · Python · DuckDB

  A headless, local-first evidence engine for AI agents over embedded DuckDB. Serves versioned, replayable knowledge across 31 domain packs via CLI, MCP, and REST—citing exact source offsets, refusing insufficient evidence, and exporting offline-verifiable evidence bundles.

- [Modulo](https://github.com/KrasForge/Modulo)

  Systems & sandboxing · Java · TypeScript · WASM

  A self-hosted workspace (Spring Boot, PostgreSQL, Keycloak, React/Electron/Android) with a fixed knowledge core, ~130 plugins, and 37 transactional packs. Runs custom code in QuickJS-on-WASM sandboxes and out-of-process gRPC plugins, enforcing capability-bounded automations and signed human-approval gates.

## Contact and profiles

[Email: ikey168@proton.me](mailto:ikey168@proton.me) · [CV](__BASE_PATH__/cv.pdf) · [GitHub: KrasForge](https://github.com/KrasForge) · [ORCID: 0009-0007-1039-5930](https://orcid.org/0009-0007-1039-5930)

<!-- TODO_LINKEDIN: add " · [LinkedIn](https://www.linkedin.com/in/…)" to the line above once the profile URL is known. -->

---
title: Home
description: Ilja Krasnjanski's projects, writing, papers and tools, from operating systems and knowledge tools to audio hardware, game engines and security research.
template: splash
hero:
  title: Ilja Krasnjanski
  tagline: I build systems and study how they fail, from operating systems, knowledge tools and audio hardware to game engines and security research. This is where the projects, the writing and the papers come together.
  actions:
    - text: Read the blog
      link: __BASE_PATH__/blog/
    - text: Projects
      link: '#projects'
    - text: GitHub
      link: https://github.com/KrasForge
---

## Projects

- [Noesis](https://github.com/KrasForge/Noesis)

  Knowledge and agents · Python

  A generative knowledge engine. It ingests documents, mines arguments and evidence, and exposes everything through a generative interface planned at run time from intent, with an MCP capability plane that agents compose against. A [Firefox extension](https://github.com/KrasForge/noesis-browser-capture) captures pages, selections and tab groups into it.

- [Modulo](https://github.com/KrasForge/Modulo)

  Knowledge and agents · TypeScript

  A self-hosted personal operating system: a small, fixed knowledge core of notes, links, tags and users, with everything else delivered as plugins and packs, and visual automations whose every run is recorded, bounded by explicit capability grants and stoppable at a signed human approval.

- [Praxis](https://github.com/KrasForge/Praxis)

  Knowledge and agents · Python

  A process execution kernel that refuses to call unverified work successful. It runs native programs, shell commands, agent adapters and remote workers, and keeps exit codes apart from verified results all the way to the commit boundary. Its [agent harness](https://github.com/KrasForge/praxis-harness) adds confined workers and an authority-filtered MCP bridge.

- [Laplace](https://github.com/KrasForge/Laplace)

  Systems · C

  A time-traveling debugger built as an operating system: record a session, then scrub the whole machine backward. An x86_64 microkernel with orthogonal persistence, gdb reverse execution and an MCP interface for AI agents.

- [Tessera](https://github.com/KrasForge/Tessera)

  Systems · C

  A microkernel audio operating system for ARM Cortex-A in which every plugin runs in its own MMU-isolated address space.

- [Radian](https://github.com/KrasForge/Radian)

  Audio hardware · VHDL

  A 2D finite-difference physical-modeling synthesis engine in structural VHDL: a vibrating membrane, plate or gong solved on FPGA fabric, with a nonlinear chaos term, playable polyphonically over MIDI and CV.

- [Charta](https://github.com/KrasForge/Charta)

  Graphics and games · C++

  From paper to playable: a C++17 and OpenGL engine that turns drawings, floor plans and map data into living, rewindable 3D worlds, with a deterministic, replay-verifiable simulation and Doodlebound, a game that makes a hand-drawn dungeon playable.

## Writing

- [UNK_DeadDrop](__SERIES_PATH__/)

  Blog series · 24 parts · 2026

  Developer-targeted recruitment malware followed from three phishing emails through delivery, collection, infrastructure, personas and attribution, and on to PolinRider, a separate operation.

- [The blog](__BASE_PATH__/blog/)

  Posts and series

  New posts and series about these projects will appear on the blog.

## Papers

- [UNK_DeadDrop: An Overview of a Recruitment-Malware Operation Against Software Developers, from Target Harvesting to Cash-Out](__BASE_PATH__/papers/Paper-01-I-Overview.pdf)

  Preprint · 2026

- [Initial Access in UNK_DeadDrop: ClickFix Pages, a Malicious Editor Extension and Auto-Executing Repositories](__BASE_PATH__/papers/Paper-02-II-Initial-Access.pdf)

  Preprint · 2026

- [The UNK_DeadDrop Implant: Credential Collection, Screen Streaming and COM-Based Privilege Elevation in an Overlord-Derived Toolkit](__BASE_PATH__/papers/Paper-03-III-Implant.pdf)

  Preprint · 2026

- [Command-and-Control Infrastructure of UNK_DeadDrop, 2025–2026: GitLab Dead Drops, Administration Panels and Hosting](__BASE_PATH__/papers/Paper-04-IV-C2-Infrastructure.pdf)

  Preprint · 2026

- [Financial Flows Behind Blockchain-Resolved Command and Control: Funding, Laundering and Cash-Out in PolinRider, with Observations on UNK_DeadDrop](__BASE_PATH__/papers/Paper-05-V-Financial-Flows.pdf)

  Preprint · 2026

- [The TronzitVeca Persona Farm: Fabricated Developer Identities and Copied Commit Histories on GitHub](__BASE_PATH__/papers/Paper-06-VI-Persona-Farm.pdf)

  Preprint · 2026

- [PolinRider: Repository Propagation and Blockchain-Resolved Command and Control Across TRON, BNB Smart Chain and Ethereum](__BASE_PATH__/papers/Paper-07-VII-PolinRider.pdf)

  Preprint · 2026

- [Distinguishing UNK_DeadDrop, PolinRider and the Contagious Interview Ecosystem: Linking Criteria and External Attribution](__BASE_PATH__/papers/Paper-08-VIII-Separation-and-Attribution.pdf)

  Preprint · 2026

- [Static Detection of Developer-Targeted Lures: String Recovery, Configuration-Initiated Execution and the Limits of Source Scanning](__BASE_PATH__/papers/Paper-09-IX-Static-Detection.pdf)

  Preprint · 2026

## Tools and code

- [unk-scanner](https://github.com/KrasForge/unk-scanner)

  Security · JavaScript

  A static scanner that parses JavaScript without executing it, recovers obfuscated strings for review and checks the configuration that runs when a folder is opened. It ships with 33 experimental YARA rules and inert fixtures for defensive analysis of developer-targeting lures.

## Talks and appearances

- [Before the Agent Opens the Folder: Static Triage of AI-Editor Recruitment Lures](https://caro2027.org/programme/)

  Talk · CARO Workshop 2027 · Brussels · 9 to 11 March 2027

  How recruitment lures reach developers through the configuration an editor or coding agent acts on when a folder is opened, and what static triage can catch before anything runs.

## Contact and profiles

[GitHub: KrasForge](https://github.com/KrasForge) · [ORCID: 0009-0007-1039-5930](https://orcid.org/0009-0007-1039-5930)

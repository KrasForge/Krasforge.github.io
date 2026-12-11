---
title: About me
description: Ilja Krasnjanski, independent security researcher publishing as Quaesitor. Writing, papers, tools and contact.
template: splash
hero:
  title: Ilja Krasnjanski
  tagline: I'm an independent security researcher publishing as Quaesitor. I study developer recruitment lures, malware and detection methods, and publish the evidence behind each finding.
  actions:
    - text: Read the blog
      link: __BASE_PATH__/
    - text: GitHub
      link: https://github.com/KrasForge
    - text: ORCID
      link: https://orcid.org/0009-0007-1039-5930
---

## Writing

- [UNK_DeadDrop](__SERIES_PATH__/)

  Blog series · 24 parts · 2026

  Developer-targeted recruitment malware followed from three phishing emails through delivery, collection, infrastructure, personas and attribution, and on to PolinRider, a separate operation.

## Papers

*Recruitment Malware Against Software Developers, 2024–2026* is a series of nine papers on UNK_DeadDrop and the separate PolinRider operation. Paper I connects the stages, and Papers II to IX treat each one in depth. All nine are preprints dated 19 November 2026, with an evidence cutoff of 17 November 2026; six were revised on 11 December 2026 to correct details.

- [UNK_DeadDrop: An Overview of a Recruitment-Malware Operation Against Software Developers, from Target Harvesting to Cash-Out](__BASE_PATH__/papers/Paper-01-I-Overview.pdf)

  Paper I · Preprint · 19 November 2026, revised 11 December 2026 · PDF, 14 pages

- [Initial Access in UNK_DeadDrop: ClickFix Pages, a Malicious Editor Extension and Auto-Executing Repositories](__BASE_PATH__/papers/Paper-02-II-Initial-Access.pdf)

  Paper II · Preprint · 19 November 2026, revised 11 December 2026 · PDF, 19 pages

- [The UNK_DeadDrop Implant: Credential Collection, Screen Streaming and COM-Based Privilege Elevation in an Overlord-Derived Toolkit](__BASE_PATH__/papers/Paper-03-III-Implant.pdf)

  Paper III · Preprint · 19 November 2026, revised 11 December 2026 · PDF, 19 pages

- [Command-and-Control Infrastructure of UNK_DeadDrop, 2025–2026: GitLab Dead Drops, Administration Panels and Hosting](__BASE_PATH__/papers/Paper-04-IV-C2-Infrastructure.pdf)

  Paper IV · Preprint · 19 November 2026, revised 11 December 2026 · PDF, 22 pages

- [Financial Flows Behind Blockchain-Resolved Command and Control: Funding, Laundering and Cash-Out in PolinRider, with Observations on UNK_DeadDrop](__BASE_PATH__/papers/Paper-05-V-Financial-Flows.pdf)

  Paper V · Preprint · 19 November 2026 · PDF, 21 pages

- [The TronzitVeca Persona Farm: Fabricated Developer Identities and Copied Commit Histories on GitHub](__BASE_PATH__/papers/Paper-06-VI-Persona-Farm.pdf)

  Paper VI · Preprint · 19 November 2026, revised 11 December 2026 · PDF, 15 pages

- [PolinRider: Repository Propagation and Blockchain-Resolved Command and Control Across TRON, BNB Smart Chain and Ethereum](__BASE_PATH__/papers/Paper-07-VII-PolinRider.pdf)

  Paper VII · Preprint · 19 November 2026, revised 11 December 2026 · PDF, 23 pages

- [Distinguishing UNK_DeadDrop, PolinRider and the Contagious Interview Ecosystem: Linking Criteria and External Attribution](__BASE_PATH__/papers/Paper-08-VIII-Separation-and-Attribution.pdf)

  Paper VIII · Preprint · 19 November 2026 · PDF, 21 pages

- [Static Detection of Developer-Targeted Lures: String Recovery, Configuration-Initiated Execution and the Limits of Source Scanning](__BASE_PATH__/papers/Paper-09-IX-Static-Detection.pdf)

  Paper IX · Preprint · 19 November 2026 · PDF, 20 pages

## Tools and code

- [unk-scanner](https://github.com/KrasForge/unk-scanner)

  Code · GitHub

  A static scanner that parses JavaScript without executing it and recovers obfuscated strings for review.

- [UNK_DeadDrop companion](https://github.com/KrasForge/unk-deaddrop-companion)

  Code · GitHub

  Parse-only AST scanning, 33 experimental YARA rules and inert fixtures for defensive analysis of developer-targeting lures.

## Talks and appearances

None listed yet.

## Contact and profiles

[GitHub: KrasForge](https://github.com/KrasForge) · [ORCID: 0009-0007-1039-5930](https://orcid.org/0009-0007-1039-5930)

## Background

My work on UNK_DeadDrop examines recruitment lures aimed at developers, malware collection routines and the infrastructure supporting them.

The investigation began with three phishing messages I received in June and July 2026. I traced the associated artifacts through static analysis, repository history and configuration records, and developed the companion YARA rules and `unk-scanner` to help other analysts inspect related files. The series and its papers document the methods, findings and gaps in the available evidence. The supporting files are collected in the [research materials](__SERIES_PATH__/research-materials/).

## Site analytics

This site counts page views with [GoatCounter](https://www.goatcounter.com/), an open-source analytics service. It sets no cookies and stores nothing in your browser. For each view it records the page, the referring site, your browser, operating system, screen width and language, and an approximate country derived from your IP address. Your IP address itself is not stored. To recognise repeat visits, GoatCounter keeps your IP address and browser identifier in memory for at most eight hours and never writes them to its database. The counter script loads from `gc.zgo.at`. Details are in [GoatCounter's privacy policy](https://www.goatcounter.com/help/privacy).

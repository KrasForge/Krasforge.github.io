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

- [UNK_DeadDrop: An Artifact-Based Study of Recruitment Malware, Credential Collection, and Operator Infrastructure](__SERIES_PATH__/downloads/UNK_DeadDrop-Preprint.pdf)

  Preprint · 2026 · [Zenodo, current version](https://doi.org/10.5281/zenodo.23829170) · [Concept DOI](https://doi.org/10.5281/zenodo.23652297) · CC BY 4.0

- [Static AST-Based Triage of Socially-Engineered Developer Lures: Proving Obfuscator Rotations Without Execution](__SERIES_PATH__/downloads/UNK-Scanner-Paper.pdf)

  Preprint · 2026 · [Zenodo record](https://doi.org/10.5281/zenodo.23826671) · [Concept DOI](https://doi.org/10.5281/zenodo.23823715) · CC BY 4.0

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

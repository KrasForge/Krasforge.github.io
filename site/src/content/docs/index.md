---
head:
  - tag: meta
    attrs:
      property: og:image
      content: "https://example.github.io/UNK_DeadDrop/og/home.png"
  - tag: meta
    attrs:
      property: og:image:width
      content: "1200"
  - tag: meta
    attrs:
      property: og:image:height
      content: "630"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "UNK_DeadDrop technical series"
  - tag: meta
    attrs:
      name: twitter:image
      content: "https://example.github.io/UNK_DeadDrop/og/home.png"
title: UNK_DeadDrop technical series
description: Twenty-four articles tracing developer-targeted recruitment malware from delivery artifacts through collection, infrastructure, personas, attribution and the separate PolinRider operation.
template: splash
hero:
  tagline: An artifact-led investigation of developer-targeted phishing and its supporting collection infrastructure.
  actions:
    - text: Start with Part 1
      link: /UNK_DeadDrop/articles/01-clickfix-clipboard-manipulation/
      icon: right-arrow
    - text: Read the technical paper
      link: /UNK_DeadDrop/downloads/UNK_DeadDrop-Preprint.pdf
      variant: minimal
    - text: Read the scanner paper
      link: /UNK_DeadDrop/downloads/UNK-Scanner-Paper.pdf
      variant: minimal
    - text: Open Source Detection Rules
      link: https://github.com/KrasForge/unk-scanner
      variant: minimal
---

## About the series

The series starts with three recruitment messages received in June and July 2026. It follows the evidence through clipboard substitution, a malicious editor extension, credential and wallet collection, mutable infrastructure, targeting databases, administration software and experimental detections, then on to the persona farm behind the operators' credibility, the control layer after October, and PolinRider, a separate operation that the investigation ran into along the way.

Parts 1 to 14 began with evidence ending on 24 July 2026 and have been brought up to the case record of 17 November 2026; Parts 15 to 24 rest on that record. Public reporting was checked through 18 November 2026. Each article distinguishes static capability from observed execution and identifies where the retained artifacts stop.

## Scope

The published material excludes raw contact databases, credentials, and a complete forensic sample set. Supporting PDFs are edited evidence reports derived from the restricted case material. The series does not claim successful compromise, financial loss, or real-world attribution where the artifacts do not establish those outcomes.

## About the author

Ilja Krasnjanski is an independent security researcher publishing as KrasForge. He studies developer recruitment lures, malware and detection methods. [More about the author](/UNK_DeadDrop/about/).

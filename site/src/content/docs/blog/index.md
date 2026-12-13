---
title: Blog
description: Investigations of developer-targeted malware by Ilja Krasnjanski, published with the evidence behind each finding.
template: splash
hero:
  title: Security research on attacks <em>aimed at developers.</em>
  tagline: Long-form investigations that start from the artifacts, with the evidence, papers and detections behind each finding published alongside.
  actions:
    - text: Start with Part 1
      link: /UNK_DeadDrop/articles/01-clickfix-clipboard-manipulation/
    - text: About me
      link: /about/
---

## UNK_DeadDrop

Developer-targeted recruitment malware followed from three phishing emails through delivery, collection, infrastructure, personas and attribution, and on to PolinRider, a separate operation. 24 parts, 2026. [Research materials, evidence and scope](/UNK_DeadDrop/research-materials/)

### Delivery and collection

1. [Anatomy of a Developer Lure: ClickFix Clipboard Manipulation](/UNK_DeadDrop/articles/01-clickfix-clipboard-manipulation/)
   <span class="q-dek">How a fake recruitment verification page replaces a copied command with one that also runs an installer, how the kit changed between July and November 2026, and what that means for detection.</span>
2. [How a Malicious VSIX Uses the Signed Editor Runtime](/UNK_DeadDrop/articles/02-vsix-editor-execution/)
   <span class="q-dek">How a fake Google Update Support extension installs collection components, elevates silently through an auto-elevating COM object and turns the editor's own Electron binary into a Node interpreter on Windows.</span>
3. [Parsing Without Executing: JavaScript Deobfuscation with Acorn](/UNK_DeadDrop/articles/03-acorn-deobfuscation/)
   <span class="q-dek">Rebuilding an AES key from sixteen obfuscated fragments with Acorn, and proving it with authenticated decryption without ever running the malicious extension.</span>
4. [Inside the Collector: Browser Credentials and Wallet Files](/UNK_DeadDrop/articles/04-credential-wallet-collection/)
   <span class="q-dek">How the collector defeats Chrome's App-Bound Encryption, sweeps the user's folders for wallet material and recovery files, and what limits its reach.</span>
5. [Beyond Screenshot Strings: Reconstructing Screen Capture](/UNK_DeadDrop/articles/05-screen-capture-analysis/)
   <span class="q-dek">Frame-comparison symbols in the Go agents, a mandatory Windows capture bundle, and why the screen, not only the disk, is the unit of incident scoping.</span>

### Infrastructure and operations

6. [Following the GitLab Dead Drop: Configuration Changes and C2 History](/UNK_DeadDrop/articles/06-gitlab-dead-drop-infrastructure/)
   <span class="q-dek">How a GitLab-hosted configuration file let the UNK_DeadDrop operators change servers without new payloads, what its revision history reveals, and how the dead drop was rebuilt twice after it went dark in October.</span>
7. [From Commit Metadata to a Developer Target List](/UNK_DeadDrop/articles/07-developer-target-harvesting/)
   <span class="q-dek">Reconstructing the harvester, sender configuration and aggregate counts behind two SQLite targeting pools.</span>
8. [Inside rms-platform: Delivery Monitoring and Wallet Administration](/UNK_DeadDrop/articles/08-administration-platform/)
   <span class="q-dek">What seventy recovered frontend modules reveal about repository monitoring, wallet workflows and authorization limits.</span>
9. [Tracing the ECHOES Archive: Payload Lineage and Image Provenance](/UNK_DeadDrop/articles/09-echoes-lineage-image-provenance/)
   <span class="q-dek">Four revisions of the ECHOES lure archive, a final payload that was never recovered, and C2PA data in its poster that records an AI image pipeline.</span>

### Synthesis and defense

10. [From Three Phishing Emails to a Connected Investigation](/UNK_DeadDrop/articles/10-investigation-connections/)
   <span class="q-dek">The pivots linking recruitment messages, delivery artifacts, payload configuration and supporting software.</span>
11. [Building and Testing Detections for UNK_DeadDrop](/UNK_DeadDrop/articles/11-detection-engineering/)
   <span class="q-dek">Thirty-three YARA rules replayed against retained artifacts, followed by a separate noise review, a static scanner evaluation and a look at what source scanning cannot see.</span>
12. [Where Overlord Ends and the Collection Toolchain Begins](/UNK_DeadDrop/articles/12-framework-and-collection-boundary/)
   <span class="q-dek">Overlord build metadata, browser-store selectors, wallet-upload markers and capture components in the Linux agent.</span>
13. [What 2.8 Million Files Revealed About unk-scanner](/UNK_DeadDrop/articles/13-scanner-registry-benchmark/)
   <span class="q-dek">Two false alarms in recently changed npm packages, low coverage of public malware, and the limits of a larger static-analysis benchmark.</span>
14. [When a Decoder Returns the Wrong Strings](/UNK_DeadDrop/articles/14-scanner-recovery-and-bypasses/)
   <span class="q-dek">A changed array-rotation loop exposed incorrect recovery, while eighteen of nineteen small variants evaded a rule, lowered severity or defeated decoding.</span>

### Personas, control and attribution

15. [The TronzitVeca Persona Farm: Borrowed Histories and Manufactured Developers](/UNK_DeadDrop/articles/15-persona-farm/)
   <span class="q-dek">How a persona farm behind UNK_DeadDrop built developer reputations from other people's commits, how its operator identity ties together, and how a direction-and-date test separates its personas from the developers it copied.</span>
16. [After October: Dead-Drop Successors, Panel Lineage and One Hosting Provider](/UNK_DeadDrop/articles/16-control-layer-after-october/)
   <span class="q-dek">How UNK_DeadDrop rebuilt its GitLab dead drop twice after a 22 October outage, what a watch on a known path could not see, and what panel code, Cortex and the Advin hosting concentration do and do not establish.</span>
17. [Two Operations, One Ecosystem: Separating UNK_DeadDrop from PolinRider](/UNK_DeadDrop/articles/17-two-operations-one-ecosystem/)
   <span class="q-dek">Why UNK_DeadDrop and PolinRider are two operations, why shared techniques, hosting and victims do not link them, and which publisher makes each attribution.</span>

### PolinRider

18. [Following a Developer from UNK_DeadDrop to PolinRider](/UNK_DeadDrop/articles/18-polinrider-following-a-developer/)
   <span class="q-dek">A second take-home assessment in one developer's account ran an extra file before the application started, and that file belonged to a different operation with its own delivery, resolver and hosting.</span>
19. [How PolinRider Uses Blockchains as an Address Book](/UNK_DeadDrop/articles/19-polinrider-ethereum-address-book/)
   <span class="q-dek">The Hiring777 loader finds its server in the recipient field of an Ethereum transfer, while PolinRider's older TRON branch keeps payloads on BNB Smart Chain behind a succession of on-chain pointers.</span>
20. [Three Resolver Wallets and Eleven Hosts](/UNK_DeadDrop/articles/20-polinrider-wallets-and-hosts/)
   <span class="q-dek">A closed enumeration of PolinRider's Ethereum resolver found three wallets handing one pool of hosts between them, run by a scheduler and paid for out of a drain collection wallet.</span>
21. [When One Assessment Reaches Nineteen Repositories](/UNK_DeadDrop/articles/21-polinrider-repository-spread/)
   <span class="q-dek">An infected workstation writes the PolinRider kit into every repository it can push to by amending existing commits under their authors' names, so author dates mislead and write access becomes the exposure.</span>
22. [What 2,300 Affected Accounts Actually Means](/UNK_DeadDrop/articles/22-polinrider-counting-repositories/)
   <span class="q-dek">Five code-search passes give a floor of at least 2,300 GitHub accounts whose repositories carry PolinRider's launcher, and the differences between the passes say as much about search as about spread.</span>
23. [Detecting PolinRider Beyond a Filename](/UNK_DeadDrop/articles/23-polinrider-detection/)
   <span class="q-dek">Multi-engine scanners and a JavaScript-only source scanner saw almost none of PolinRider, while a check on what a repository runs automatically and on asset files that parse as JavaScript reached every launcher in a real-world test.</span>
24. [Following PolinRider's Money: Gas, Bridges, Laundering and Cash-Out](/UNK_DeadDrop/articles/24-polinrider-money/)
   <span class="q-dek">What PolinRider's on-chain C2 costs, how stolen money pays for it, where the proceeds cross chains and cash out, and why UNK_DeadDrop's cash-out stays out of sight.</span>

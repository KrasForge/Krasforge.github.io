---
title: Blog
description: Investigations of developer-targeted malware by Ilja Krasnjanski, published with the evidence behind each finding.
template: splash
hero:
  title: Security research on attacks <em>aimed at developers.</em>
  tagline: Long-form investigations that start from the artifacts, with the evidence, papers and detections behind each finding published alongside.
  actions:
    - text: Start with UNK_DeadDrop
      link: /UNK_DeadDrop/
    - text: About me
      link: /about/
---

## UNK_DeadDrop

Developer-targeted recruitment malware followed from three phishing emails through delivery, collection, infrastructure, personas and attribution, and on to PolinRider, a separate operation. 24 parts, 2026. [Series overview](/UNK_DeadDrop/) · [Research materials](/UNK_DeadDrop/research-materials/)

### UNK_DeadDrop: delivery, collection and infrastructure

1. [Anatomy of a Developer Lure: ClickFix Clipboard Manipulation](/UNK_DeadDrop/articles/01-clickfix-clipboard-manipulation/)
2. [How a Malicious VSIX Uses the Signed Editor Runtime](/UNK_DeadDrop/articles/02-vsix-editor-execution/)
3. [Parsing Without Executing: JavaScript Deobfuscation with Acorn](/UNK_DeadDrop/articles/03-acorn-deobfuscation/)
4. [Inside the Collector: Browser Credentials and Wallet Files](/UNK_DeadDrop/articles/04-credential-wallet-collection/)
5. [Beyond Screenshot Strings: Reconstructing Screen Capture](/UNK_DeadDrop/articles/05-screen-capture-analysis/)
6. [Following the GitLab Dead Drop: Configuration Changes and C2 History](/UNK_DeadDrop/articles/06-gitlab-dead-drop-infrastructure/)
7. [From Commit Metadata to a Developer Target List](/UNK_DeadDrop/articles/07-developer-target-harvesting/)
8. [Inside rms-platform: Delivery Monitoring and Wallet Administration](/UNK_DeadDrop/articles/08-administration-platform/)
9. [Tracing the ECHOES Archive: Payload Lineage and Image Provenance](/UNK_DeadDrop/articles/09-echoes-lineage-image-provenance/)
10. [From Three Phishing Emails to a Connected Investigation](/UNK_DeadDrop/articles/10-investigation-connections/)
11. [Building and Testing Detections for UNK_DeadDrop](/UNK_DeadDrop/articles/11-detection-engineering/)
12. [Where Overlord Ends and the Collection Toolchain Begins](/UNK_DeadDrop/articles/12-framework-and-collection-boundary/)
13. [What 2.8 Million Files Revealed About unk-scanner](/UNK_DeadDrop/articles/13-scanner-registry-benchmark/)
14. [When a Decoder Returns the Wrong Strings](/UNK_DeadDrop/articles/14-scanner-recovery-and-bypasses/)

### UNK_DeadDrop: personas, control layer and attribution

15. [The TronzitVeca Persona Farm: Borrowed Histories and Manufactured Developers](/UNK_DeadDrop/articles/15-persona-farm/)
16. [After October: Dead-Drop Successors, Panel Lineage and One Hosting Provider](/UNK_DeadDrop/articles/16-control-layer-after-october/)
17. [Two Operations, One Ecosystem: Separating UNK_DeadDrop from PolinRider](/UNK_DeadDrop/articles/17-two-operations-one-ecosystem/)

### PolinRider, a separate operation

18. [Following a Developer from UNK_DeadDrop to PolinRider](/UNK_DeadDrop/articles/18-polinrider-following-a-developer/)
19. [How PolinRider Uses Blockchains as an Address Book](/UNK_DeadDrop/articles/19-polinrider-ethereum-address-book/)
20. [Three Resolver Wallets and Eleven Hosts](/UNK_DeadDrop/articles/20-polinrider-wallets-and-hosts/)
21. [When One Assessment Reaches Nineteen Repositories](/UNK_DeadDrop/articles/21-polinrider-repository-spread/)
22. [What 2,300 Affected Accounts Actually Means](/UNK_DeadDrop/articles/22-polinrider-counting-repositories/)
23. [Detecting PolinRider Beyond a Filename](/UNK_DeadDrop/articles/23-polinrider-detection/)
24. [Following PolinRider's Money: Gas, Bridges, Laundering and Cash-Out](/UNK_DeadDrop/articles/24-polinrider-money/)

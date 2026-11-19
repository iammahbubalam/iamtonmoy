import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://iammahbubalam.me";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | Mahbub Alam`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      url: path,
      siteName: "Mahbub Alam",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@iammahbubalam",
    },
  };
}

export const person = {
  name: "Md. Mahbub Alam",
  shortName: "Mahbub Alam",
  email: "mdmahbubnirjon@gmail.com",
  phone: "+880 1726 131573",
  phoneHref: "+8801726131573",
  location: "Dhaka, Bangladesh",
  cv: "/md-mahbub-alam-cv.pdf",
  agnos: "https://www.agnosgroup.com/",
  zendevz: "https://zendevz.com/",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/iammahbubalam" },
    { label: "GitHub", href: "https://github.com/iammahbubalam" },
    { label: "X", href: "https://x.com/iammahbubalam" },
  ],
};

export const heroMetrics = [
  { value: "3,000+", label: "Users on ZenDevz Cloud" },
  { value: "10,000+", label: "Concurrent exam sessions" },
  { value: "1,715", label: "Automated ERP ledger tests" },
  { value: "ACL ’26", label: "Co-first author, Findings" },
] as const;

export const liveSites = [
  {
    domain: "zendevz.com",
    shot: "zendevz",
    what: "Community-powered cloud serving managed K3s and VMs",
    note: "3,000+ users",
  },
  {
    domain: "rokomferi.com",
    shot: "rokomferi",
    what: "Handcrafted bangles D2C storefront",
    note: "Powered by Kommerz",
  },
  {
    domain: "valancis.com",
    shot: "valancis",
    what: "Multi-category leather handbag storefront",
    note: "Powered by Kommerz",
  },
  {
    domain: "goowali.com",
    shot: "goowali",
    what: "Subscription farm milk & bulk supply commerce",
    note: "Recurring delivery",
  },
  {
    domain: "agnosgroup.com",
    shot: "agnosgroup",
    what: "Software engineering & AI systems studio",
    note: "My company",
  },
  {
    domain: "deltaflowlab.com",
    shot: "deltaflowlab",
    what: "AI engineering & product studio platform",
    note: "Services, work, careers",
  },
  {
    domain: "vectordynamic.com",
    shot: "vectordynamic",
    what: "Enterprise software & AI consultancy",
    note: "Services, work, careers",
  },
] as const;

export type Subsystem = {
  id: string;
  name: string;
  role: string;
  layer: string;
  plain: string;
  stack: string;
  points: string[];
};

export const subsystems: Subsystem[] = [
  {
    id: "zenager",
    name: "Zenager",
    role: "Control plane",
    layer: "Desired-State Orchestrator",
    plain:
      "The central brain. It records tenant intent and converges distributed edge compute toward that state, even when contributor machines reboot or drop offline mid-operation.",
    stack: "Go, PostgreSQL, SQLC, gRPC, REST, OIDC",
    points: [
      "Desired-state convergence: power transitions write intent, host daemons reconcile locally, and telemetry feeds settle distributed truth.",
      "Mixed-trust API boundary pairing JWT user sessions with machine API keys across admin, member, and machine_daemon roles.",
      "Type-safe SQLC data layer with a Transactional Workload Orchestrator (txManager) and composite indexes to prevent N+1 fleet queries.",
    ],
  },
  {
    id: "zctl",
    name: "zctl",
    role: "Host agent",
    layer: "Compute Daemon (Kronos)",
    plain:
      "A lightweight Go daemon contributors install to turn Linux or macOS hardware into schedulable cloud capacity with zero manual hypervisor configuration.",
    stack: "Go, Libvirt/KVM, Virtualization.framework, QCOW2, cloud-init, systemd",
    points: [
      "Durable reconciliation loop pulling desired state and self-healing from host reboots, killed processes, and VM drift.",
      "Pluggable hypervisor abstraction supporting privileged Linux Libvirt/KVM systemd units and rootless macOS Virtualization.framework helpers.",
      "Instant guest bootstrapping from QCOW2 backing-file copy-on-write snapshots with Cloud-Init injection onto the private mesh.",
    ],
  },
  {
    id: "zenoxy",
    name: "Zenoxy",
    role: "Edge proxy",
    layer: "Ingress Data Plane",
    plain:
      "The public front door. It routes wildcard subdomains and raw SSH sessions to private mesh VMs without exposing a single inbound port on contributor networks.",
    stack: "Go, Layer 7 HTTP, Layer 4 TCP/SSH, LRU + TTL Cache, PostgreSQL",
    points: [
      "Dual forwarding paths in one Go binary: Layer 7 HTTP reverse proxying and Layer 4 SSH passthrough via pre-handshake slug framing.",
      "Sub-millisecond route lookups backed by a combined TTL and LRU cache-aside layer with bounded mutation propagation.",
      "Strict CIDR target allowlists (RFC1918 and 100.64.0.0/10 CGNAT) plus upstream sanitization eliminating open-proxy SSRF vectors.",
    ],
  },
  {
    id: "zencloud",
    name: "Zencloud",
    role: "Customer console",
    layer: "User Operations Surface",
    plain:
      "The self-service console where customers launch VMs and K3s nodes, stream live telemetry, provision SSH keys, and request public edge routes.",
    stack: "Next.js, React, TypeScript, Tailwind CSS, SSR",
    points: [
      "SSR-first architecture keeping privileged data fetching on the server behind secure cookie sessions to minimize client attack surface.",
      "Config-driven navigation and operational surfaces resolved from backend contracts for runtime feature gating without redeploys.",
      "End-to-end workflows for VM lifecycles, live telemetry, automated SSH PEM provisioning, and public/private exposure requests.",
    ],
  },
  {
    id: "zenith",
    name: "Zenith",
    role: "Admin console",
    layer: "Fleet Governance Plane",
    plain:
      "The operator control room governing user accounts, compute quotas, fleet health, exposure approvals, and live console configuration.",
    stack: "Next.js, TypeScript, Edge Middleware, Server Actions",
    points: [
      "Edge-gated administrative security validating roles and cryptographic tokens before any admin route executes.",
      "Live exposure review queues supporting instant approve, reject, pause, and bulk-pause state controls across tenant mappings.",
      "Built-in authoring plane with Server Action mutations and downstream webhooks that invalidate dependent app caches immediately.",
    ],
  },
  {
    id: "zenvault",
    name: "Zenvault",
    role: "Backups",
    layer: "Durability & Recovery Service",
    plain:
      "An isolated backup orchestrator running scheduled snapshots across PostgreSQL databases, VPS disks, and S3 stores, with automated restore verification.",
    stack: "Go, Gin, gRPC, Protocol Buffers, PostgreSQL, Object Storage",
    points: [
      "Dual-interface isolation: Gin REST endpoints for operators and high-throughput gRPC contracts for internal service orchestration.",
      "Automated cron schedules, retention enforcement, and point-in-time recovery spanning databases, block storage, and S3 buckets.",
      "Dedicated service-account auth and immutable audit logs kept completely isolated from the control-plane database.",
    ],
  },
  {
    id: "znet",
    name: "Znet",
    role: "Mesh network",
    layer: "Declarative Network Fabric",
    plain:
      "The encrypted peer-to-peer mesh linking contributor hosts across homes, offices, and regions into one flat, zero-trust private network.",
    stack: "WireGuard, Headscale, DERP, Tailscale SSH, OIDC, IaC",
    points: [
      "Self-hosted Headscale control plane coordinating encrypted WireGuard tunnels with sharded controller Infrastructure as Code.",
      "Custom DERP relay topology punching reliably through restrictive home NATs and corporate firewalls.",
      "Identity-bound Tailscale SSH backed by OIDC authentication—eliminating static private key sprawl across the fleet.",
    ],
  },
];

export type CaseStudy = {
  name: string;
  category: string;
  line: string;
  figure: string;
  metrics: string[];
  problem: string;
  built: string[];
  result: string;
  shots?: readonly string[];
  stack: string;
};

export const cases: CaseStudy[] = [
  {
    name: "Kommerz",
    category: "Multi-Tenant Commerce Engine",
    line: "One product-agnostic commerce core powering two live retail brands",
    figure: "2 live storefronts",
    metrics: ["1 shared Go/PostgreSQL core", "2 production storefronts", "Redis + TanStack Query caching"],
    problem:
      "Every new online retail brand meant rebuilding the same backend from scratch. Rokomferi sells handcrafted bangles while Valancis sells handbags—distinct catalogues and merchandising rules, yet identical core mechanics underneath.",
    built: [
      "Modelled orders, inventory, pricing, and fulfilment in a Domain-Driven Go & PostgreSQL core whose catalogue abstraction handles arbitrary product types without backend forks.",
      "Delivered a white-label Next.js storefront paired with a full Admin and CMS suite, keeping catalogue browsing and checkout fast via Redis server caching and TanStack Query.",
      "Led requirements directly with both brand owners to turn bespoke store builds into a repeatable multi-tenant platform.",
    ],
    result: "Onboarding a new retail brand dropped from a full engineering rebuild to a storefront re-skin—both brands run on one shared codebase today.",
    shots: ["rokomferi", "valancis"],
    stack: "Go, Next.js, PostgreSQL, Redis, DDD, TanStack Query",
  },
  {
    name: "Vocalis",
    category: "Real-Time Multimodal AI SaaS",
    line: "Self-hosted AI examiner sustaining 6,000+ learners in live IELTS & PTE practice",
    figure: "6,000+ learners",
    metrics: ["6,000+ active users", "Self-hosted NVIDIA GPU stack", "Multi-tenant merchant resale"],
    problem:
      "Mock speaking tests traditionally demand one live human examiner per student. That bottleneck capped coaching centre growth and made per-call third-party speech APIs prohibitively expensive at scale.",
    built: [
      "Automated fluency, pronunciation, and lexical scoring end to end with a lightweight human review layer for borderline evaluations.",
      "Self-hosted the entire speech pipeline—Faster-Whisper STT, TTS voice synthesis, and Gemini reasoning—on NVIDIA GPU nodes so student audio stays private with zero per-minute vendor fees.",
      "Engineered a Go and Redis voice queuing layer that keeps real-time spoken test sessions responsive when thousands of learners practice simultaneously.",
    ],
    result: "Launched as a direct student subscription and resold to partner coaching centres as isolated merchants on the same multi-tenant platform.",
    stack: "Next.js, Python, Go, FastAPI, Redis, Faster-Whisper, Gemini, NVIDIA GPU",
  },
  {
    name: "Preepify",
    category: "High-Concurrency Exam Platform",
    line: "8-service Go monorepo built for 10,000+ students starting the same exam second",
    figure: "10,000+ concurrent",
    metrics: ["10,000+ simultaneous starts", "<15ms internal gRPC latency", "Zero double-submissions or double-bills"],
    problem:
      "Nationwide model tests unlock at an exact timestamp. Ten thousand students request identical question sets at the same second over flaky 3G/4G mobile connections that frequently drop mid-submission or mid-payment.",
    built: [
      "Designed an 8-service Go monorepo communicating strictly over HTTP/2 gRPC with a uniform four-layer clean architecture and minimal wire-only shared contracts.",
      "Collapsed thundering-herd question fetches into a single database read via Go singleflight, protected by Kong Redis rate limiting at the ingress.",
      "Guarded exam submissions and bKash/Nagad payments with distributed Redis SETNX idempotency locks and consolidated all 8 services onto partitioned PostgreSQL 16 tables.",
    ],
    result: "Sustains nationwide exam spikes on a self-hosted two-node K3s cluster at under 15 ms internal RPC latency and near-zero cloud spend.",
    stack: "Go, gRPC, Protobuf, Kong, PostgreSQL 16, Redis 7, K3s, Docker",
  },
  {
    name: "Oakebase",
    category: "Modular Financial ERP Core",
    line: "Double-entry accounting and inventory core backed by 1,715 automated tests",
    figure: "1,715 automated tests",
    metrics: ["11 ArchUnit-enforced modules", "539 unit + 1,176 integration tests", "NUMERIC(19,4) ACID ledgers"],
    problem:
      "In commercial ERP systems, even a tiny race condition between credit checks, stock reservations, and accounting entries turns into an unexplainable month-end discrepancy.",
    built: [
      "Structured purchasing, sales, inventory, and double-entry accounting across 11 bounded Spring Boot 4 modules with compile-time boundary enforcement via ArchUnit.",
      "Executed credit checks, FEFO batch/expiry stock reservations, and NUMERIC(19,4) ledger postings inside single ACID transactions backed by immutable database guards and optimistic locking.",
      "Orchestrated deliberate lock-contention race tests with pg_blocking_pids and deterministic Idempotency-Key replay, proving a zero-net trial balance under concurrency.",
    ],
    result: "Every commit is gated by 539 unit and 1,176 Testcontainers integration tests executing against live PostgreSQL 18 instances.",
    stack: "Java 25, Spring Boot 4.1, PostgreSQL 18, Flyway, Testcontainers, ArchUnit",
  },
  {
    name: "Codex Intelligence",
    category: "AI Developer Tooling & MCP",
    line: "Sub-100ms semantic codebase intelligence for live Odoo version migrations",
    figure: "<100ms hybrid search",
    metrics: ["56,000+ AST code blocks", "612 modules & 25,000+ files", "<100ms Qdrant hybrid retrieval"],
    problem:
      "An official Odoo partner spent its slowest engineering hours migrating legacy modules across versions because coding assistants hallucinated APIs without understanding the live multi-module dependency graph.",
    built: [
      "Parsed 25,000+ source files across 612 Odoo modules using AST-aware chunking into 56,000+ indexed semantic blocks.",
      "Built sub-100ms hybrid dense + sparse retrieval in Qdrant using BGE-M3 embeddings exposed over FastAPI.",
      "Shipped an internal Model Context Protocol (MCP) server with multi-stage validation so Claude Code and compatible agents verify real module behaviour before generating migration code.",
    ],
    result: "Transformed repetitive Odoo version upgrades and new module scaffolding into a grounded, AI-assisted engineering pipeline used daily by client teams.",
    stack: "Python, FastAPI, Qdrant, BGE-M3, MCP, AST Parsing, Next.js",
  },
  {
    name: "Sprinklare",
    category: "Autonomous Conversational Commerce",
    line: "Zero-touch WhatsApp and Facebook commerce grounded in live stock",
    figure: "Inquiry to fulfilment",
    metrics: ["Facebook & WhatsApp channels", "RAG-grounded stock checks", "Automated n8n fulfilment"],
    problem:
      "Growing merchants lose revenue in unread DMs. Manual replies cannot keep pace with peaks, while ungrounded chatbots invent discounts or sell out-of-stock SKUs.",
    built: [
      "Paired Gemini semantic intent parsing with a RAG retrieval layer over live inventory so replies quote verified pricing and real-time stock counts.",
      "Guided buyers conversationally from product discovery through confirmed order capture across WhatsApp and Facebook Messenger.",
      "Synchronized stock deductions, CRM records, and sales reporting through event-driven FastAPI, Django, and n8n workflows.",
    ],
    result: "Customers move autonomously from initial chat inquiry to fulfilled order without manual merchant intervention.",
    stack: "Django, FastAPI, Python, Gemini, RAG, n8n, MongoDB",
  },
  {
    name: "Amardera",
    category: "Co-Living Financial Operations",
    line: "Real-time shared-housing billing, OAuth2 auth, and RBAC in Go",
    figure: "Go & MongoDB",
    metrics: ["Idempotent batch upserts", "Document-embedded RBAC", "Goroutine monthly log rotation"],
    problem:
      "Co-living operators split fluctuating rent, utilities, and meal pools across dozens of residents every month—where stale caches or duplicate sync jobs create immediate billing disputes.",
    built: [
      "Built a decoupled Clean Architecture Go backend executing real-time ledger calculations and idempotent MongoDB UpdateOne batch upserts.",
      "Implemented server-side Google OAuth2 token verification, bcrypt-hardened AuthMiddleware, and fine-grained dynamic RBAC inside MongoDB.",
      "Paired custom request-tracing and background goroutine log rotation with keyed TanStack Query cache invalidation in the client.",
    ],
    result: "Unified resident billing, role-gated operations, and auditable financial reconciliation into one dependable platform.",
    stack: "Go, Gin, MongoDB, React Query, Clean Architecture, OAuth2",
  },
];

export const slugOf = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export const operations = [
  "Centralized Terraform definitions with remote S3 state backends keep every VPC, firewall rule, and IAM boundary peer-reviewable and reproducible.",
  "GitHub Actions CI/CD pipelines run automated test suites, build minimal Docker images, and execute zero-downtime rolling deployments.",
  "Prometheus and Grafana monitor production node health, queue depth, and SLO alerts before customer workflows feel impact.",
  "AWS workloads follow strict least-privilege IAM roles and managed secrets—never static credentials passed in configuration.",
  "Every infrastructure and service change goes through peer code review and issue tracking in GitHub.",
];

export type Paper = {
  venue: string;
  status: "Published" | "Under review";
  title: string;
  where: string;
  metrics: string;
  note: string;
  links?: { label: string; href: string }[];
};

export const papers: Paper[] = [
  {
    venue: "ACL 2026",
    status: "Published",
    title:
      "Ready to Translate, Not to Represent? Bias and Performance Gaps in Multilingual LLMs Across Language Families and Domains",
    where: "Findings of the Association for Computational Linguistics (ACL) 2026",
    metrics: "Co-first author · #1 Computational Linguistics venue",
    note: "Introduces Translation Tangles, an evaluation framework and dataset benchmarking open-source LLMs across 24 two-way language pairs with 1,439 human-annotated translation pairs for demographic and representational bias.",
    links: [
      { label: "ACL Anthology", href: "https://aclanthology.org/2026.findings-acl.68/" },
      { label: "arXiv", href: "https://arxiv.org/abs/2510.07877" },
      { label: "Code and data", href: "https://github.com/faiyazabdullah/TranslationTangles" },
    ],
  },
  {
    venue: "AIR 2026",
    status: "Published",
    title: "Hallucination to truth: a review of fact-checking and factuality evaluation in large language models",
    where: "Artificial Intelligence Review, Springer Nature",
    metrics: "Impact Factor 13.9 · 5-year IF 14.9",
    note: "Volume 59, article 70. Comprehensive survey of automated fact-checking pipelines, claim verification, and hallucination evaluation across 2020–2025.",
    links: [
      { label: "Springer", href: "https://doi.org/10.1007/s10462-025-11454-w" },
      { label: "arXiv", href: "https://arxiv.org/abs/2508.03860" },
    ],
  },
  {
    venue: "IJIS 2026",
    status: "Published",
    title:
      "Quantitative Measurement of Parkinson Disease Progression Using DaTscan Radiomics and Clinical Features With a Machine Learning–Based Approach",
    where: "International Journal of Intelligent Systems, Wiley",
    metrics: "First author · IF 3.7 · CiteScore 13.9",
    note: "Models quantitative Parkinson’s progression biomarkers from DaTscan radiomic signatures and longitudinal clinical features.",
    links: [{ label: "Wiley", href: "https://doi.org/10.1155/int/5547118" }],
  },
  {
    venue: "EAAI 2026",
    status: "Under review",
    title:
      "Medical Contrastive Language-Image Pretraining-guided Network for Text-Promptable Reasoning-Based Medical Image Segmentation",
    where: "Engineering Applications of Artificial Intelligence, Elsevier",
    metrics: "Under review · IF 8.0 · CiteScore 9.5",
    note: "Cross-anatomy text-promptable reasoning segmentation guided by multimodal semantic alignment loss.",
  },
  {
    venue: "IEEE TBD 2026",
    status: "Under review",
    title:
      "Learning to Weigh Waste: A Physics-Informed Multimodal Fusion Framework and Large-Scale Dataset for Commercial and Industrial Applications",
    where: "IEEE Transactions on Big Data",
    metrics: "Under review · Impact Factor 7.2",
    note: "Physics-informed multimodal fusion architecture and large-scale industrial dataset for automated waste estimation.",
  },
  {
    venue: "CAIS 2026",
    status: "Under review",
    title:
      "METAL: Meta Enhanced Brain Tumor Segmentation with Partial MRI Modalities Through Adaptive Fusion and Bi Level Optimization",
    where: "Complex & Intelligent Systems, Springer",
    metrics: "Under review · Impact Factor 5.8",
    note: "Bi-level meta-learning and adaptive feature fusion for brain tumor segmentation under missing MRI sequences.",
  },
];

export const timeline = [
  {
    when: "Aug 2025 – Present",
    role: "Co-founder & Principal Architect",
    org: "ZenDevz",
    text: "Architected the Go/KVM host orchestrator (zctl), WireGuard/Headscale zero-trust mesh, edge proxy, and managed K3s platform serving 3,000+ users on AWS, Terraform, and Prometheus/Grafana.",
  },
  {
    when: "Sep 2025 – Mar 2026",
    role: "Machine Learning Engineer",
    org: "Metamorphosis",
    text: "Built an MCP + Qdrant semantic code search platform (<100 ms across 25,000+ files), automated n8n operational workflows, Docker CI/CD pipelines, and production AWS EC2/S3/IAM infrastructure.",
  },
  {
    when: "May 2025 – Apr 2026",
    role: "Research Assistant",
    org: "Institute of Advanced Research, UIU",
    text: "Researched and benchmarked meta-learning and few-shot medical image segmentation architectures in Python and PyTorch for data-scarce clinical environments.",
  },
  {
    when: "Graduated 2024",
    role: "BSc in Computer Science & Engineering",
    org: "United International University",
    text: "GPA 3.62 / 4.00. Champion of the 2024 Capstone Project Competition. Undergraduate thesis on multilingual LLM bias later published as co-first author at ACL 2026.",
  },
];

export const toolkit = [
  {
    area: "Backend",
    items: "Java 25 & Spring Boot (4 years), Go, Python, gRPC / Protobuf, REST, Gin, FastAPI, Clean Architecture, Kafka, RabbitMQ",
  },
  {
    area: "Infrastructure",
    items: "Kubernetes (EKS, K3s), AWS (EC2, EKS, S3, IAM, VPC), Terraform, Docker, KVM/QEMU & libvirt, WireGuard/Headscale, GitHub Actions, Prometheus & Grafana",
  },
  {
    area: "Data",
    items: "PostgreSQL (partitioning, query tuning, SQLC), Redis, MongoDB, MySQL, Qdrant",
  },
  {
    area: "AI & Agents",
    items: "PyTorch, scikit-learn, RAG, BGE-M3 embeddings, MCP servers, AST parsing, Faster-Whisper, Gemini, n8n",
  },
  {
    area: "Security",
    items: "OAuth2 & OIDC, JWT (RS256), RBAC, mTLS, bcrypt, Tailscale SSH, least-privilege IAM",
  },
  {
    area: "Frontend",
    items: "Next.js, React, TypeScript, Tailwind CSS, TanStack Query",
  },
];

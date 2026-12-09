/* All site content lives here. Edit text in this file; pages only lay it out. */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://iammahbubalam.me",
  name: "Mahbub Alam",
  fullName: "Md. Mahbub Alam",
  role: "Founder, engineer and researcher",
  location: "Dhaka, Bangladesh",
  email: "mdmahbubnirjon@gmail.com",
  phone: "+880 1726 131573",
  phoneHref: "+8801726131573",
  cv: "/md-mahbub-alam-cv.pdf",
  agnos: "https://www.agnosgroup.com/",
  zendevz: "https://zendevz.com/",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/iammahbubalam" },
    { label: "GitHub", href: "https://github.com/iammahbubalam" },
    { label: "X", href: "https://x.com/iammahbubalam" },
  ],
} as const;

export const intro = "I build companies, the systems they run on, and the research behind them.";

/* ── The four parts ─────────────────────────────────────────────── */

export type PartId = "founder" | "engineer" | "researcher" | "person";

export type Part = {
  id: PartId;
  n: "I" | "II" | "III" | "IV";
  title: string;
  nav: string;
  href: "/founder" | "/engineer" | "/researcher" | "/person";
  lead: string;
  figure: string;
  items: string[];
  /** `ref` names a Role: the row then opens to that role's detail, and takes its id as an anchor. */
  roles: { title: string; org: string; when: string; current?: boolean; ref?: string }[];
  proof: { value: string; label: string }[];
};

export const parts: Part[] = [
  {
    id: "founder",
    n: "I",
    title: "The founder",
    nav: "Founder",
    href: "/founder",
    lead: "Two companies: a studio that builds systems for businesses, and a cloud made from spare machines.",
    figure: "2 companies",
    items: ["Agnos Limited", "ZenDevz"],
    roles: [
      { title: "Founder", org: "Agnos Limited", when: "Present", current: true },
      { title: "Co-founder", org: "ZenDevz", when: "2025 – present", current: true },
    ],
    proof: [
      { value: "3,000+", label: "people on ZenDevz" },
      { value: "7", label: "products live today" },
    ],
  },
  {
    id: "engineer",
    n: "II",
    title: "The engineer",
    nav: "Engineer",
    href: "/engineer",
    lead: "Backends that hold up under load, money and failure, and the infrastructure underneath them.",
    figure: "8 systems",
    items: ["ZenDevz Cloud", "Kommerz", "Vocalis", "Preepify", "Oakebase", "Codex Intelligence", "Sprinklare", "Amardera"],
    roles: [
      { title: "Architect", org: "ZenDevz", when: "2025 – present", current: true, ref: "zendevz" },
      { title: "Machine learning engineer", org: "Metamorphosis", when: "2025 – 2026", ref: "metamorphosis" },
    ],
    proof: [
      { value: "10,000", label: "students starting one exam at once" },
      { value: "6,000+", label: "learners on Vocalis" },
      { value: "1,715", label: "tests guarding one ledger" },
    ],
  },
  {
    id: "researcher",
    n: "III",
    title: "The researcher",
    nav: "Researcher",
    href: "/researcher",
    lead: "Where machine learning lets people down: unfair language models, unreliable answers, scarce medical data.",
    figure: "6 papers",
    items: ["ACL 2026", "AIR 2026", "IJIS 2026", "EAAI 2026", "IEEE TBD 2026", "CAIS 2026"],
    roles: [
      { title: "Research assistant", org: "Institute of Advanced Research, UIU", when: "2025 – 2026", ref: "iar" },
    ],
    proof: [
      { value: "ACL 2026", label: "co-first author" },
      { value: "3", label: "published" },
      { value: "3", label: "under review" },
    ],
  },
  {
    id: "person",
    n: "IV",
    title: "The person",
    nav: "Person",
    href: "/person",
    lead: "Based in Dhaka. Computer science at United International University, class of 2024.",
    figure: "The full record",
    items: ["Agnos Limited", "ZenDevz", "Metamorphosis", "Institute of Advanced Research", "UIU, class of 2024"],
    roles: [
      { title: "BSc, Computer Science and Engineering", org: "United International University", when: "2024" },
      { title: "Champion, Capstone Project Competition", org: "UIU", when: "2024" },
    ],
    proof: [
      { value: "2024", label: "graduated" },
      { value: "4", label: "roles on record" },
    ],
  },
];

export const partOf = (id: PartId) => parts.find((p) => p.id === id)!;
export const nextPart = (id: PartId) => parts[parts.findIndex((p) => p.id === id) + 1];

/* ── Part I: companies ──────────────────────────────────────────── */

export const companies = [
  {
    id: "agnos",
    name: "Agnos Limited",
    role: "Founder",
    domain: "agnosgroup.com",
    href: site.agnos,
    shot: "agnosgroup",
    line: "A software engineering and AI studio. A business brings the problem; we scope it, build it and run it.",
    points: [
      { title: "Platforms", text: "Commerce engines, ERPs, high-traffic exam systems." },
      { title: "Applied AI", text: "Grounded in your own data, self-hosted where it matters." },
      { title: "Operations", text: "Infrastructure that is run, monitored and backed up." },
    ],
  },
  {
    id: "zendevz",
    name: "ZenDevz",
    role: "Co-founder",
    domain: "zendevz.com",
    href: site.zendevz,
    shot: "zendevz",
    line: "A cloud made from computers that would otherwise sit idle. Live, with 3,000+ users.",
    points: [
      { title: "Contributors", text: "Lend a spare Linux or Mac machine. It becomes cloud capacity." },
      { title: "Customers", text: "Run virtual machines and Kubernetes from a web console." },
      { title: "Security", text: "An encrypted mesh. No contributor opens a single port." },
    ],
  },
] as const;

export const projectSteps = [
  { title: "Send a brief", text: "What the business does, what is not working, and when you need it." },
  { title: "Get an honest read", text: "I reply myself, on architecture, scope and fit." },
  { title: "Build and run", text: "Agnos scopes it in writing, builds it and runs it." },
];

/* ── Part II: systems ───────────────────────────────────────────── */

export type Group = "platforms" | "commerce" | "ai";

export const groups: { id: Group; title: string }[] = [
  { id: "platforms", title: "Platforms and infrastructure" },
  { id: "commerce", title: "Commerce and finance" },
  { id: "ai", title: "Applied AI" },
];

export type System = {
  slug: string;
  name: string;
  kind: string;
  group: Group;
  line: string;
  figure: string;
  metrics: string[];
  problem: string;
  built: string[];
  result: string;
  stack: string[];
  shots?: string[];
};

export const systems: System[] = [
  {
    slug: "zendevz",
    name: "ZenDevz Cloud",
    kind: "Distributed cloud platform",
    group: "platforms",
    line: "Managed Kubernetes and virtual machines on contributed hardware.",
    figure: "3,000+ users",
    metrics: ["3,000+ users", "7 subsystems", "Zero open ports on contributor networks"],
    problem: "",
    built: [],
    result: "",
    stack: ["Go", "PostgreSQL", "gRPC", "KVM", "WireGuard", "K3s", "Next.js"],
    shots: ["zendevz"],
  },
  {
    slug: "kommerz",
    name: "Kommerz",
    kind: "Multi-tenant commerce engine",
    group: "commerce",
    line: "One commerce core running two live retail brands.",
    figure: "2 live stores",
    metrics: ["1 shared core", "2 live storefronts", "New brand = re-skin, not rebuild"],
    problem:
      "Every new retail brand meant rebuilding the same backend. A bangle shop and a handbag shop sell different things on identical mechanics.",
    built: [
      "A domain-driven Go and PostgreSQL core whose catalogue handles any product type without forking.",
      "A white-label Next.js storefront with a full admin and CMS, kept fast with Redis and TanStack Query.",
      "Requirements run directly with both brand owners, turning bespoke builds into one platform.",
    ],
    result: "Launching a new brand dropped from a full rebuild to a storefront re-skin. Both brands run on one codebase.",
    stack: ["Go", "Next.js", "PostgreSQL", "Redis", "TanStack Query"],
    shots: ["rokomferi", "valancis"],
  },
  {
    slug: "vocalis",
    name: "Vocalis",
    kind: "Real-time AI speaking examiner",
    group: "ai",
    line: "A self-hosted AI examiner for IELTS and PTE speaking practice.",
    figure: "6,000+ learners",
    metrics: ["6,000+ learners", "Self-hosted GPUs", "Resold to coaching centres"],
    problem:
      "Mock speaking tests needed one human examiner per student, and per-minute speech APIs were too expensive at scale.",
    built: [
      "End-to-end scoring of fluency, pronunciation and vocabulary, with human review for borderline cases.",
      "The whole speech pipeline self-hosted on NVIDIA GPUs, so student audio stays private and costs stay flat.",
      "A Go and Redis voice queue that keeps live sessions responsive with thousands practising at once.",
    ],
    result: "Sold directly to students and resold to coaching centres as isolated tenants on one platform.",
    stack: ["Go", "Python", "FastAPI", "Redis", "Faster-Whisper", "Gemini", "Next.js"],
  },
  {
    slug: "preepify",
    name: "Preepify",
    kind: "High-concurrency exam platform",
    group: "platforms",
    line: "Built for 10,000 students starting the same exam in the same second.",
    figure: "10,000 concurrent",
    metrics: ["10,000 simultaneous starts", "Under 15 ms internal latency", "Zero double charges"],
    problem:
      "National mock exams unlock at one timestamp. Ten thousand students hit it at once, on mobile networks that drop mid-payment.",
    built: [
      "Eight Go services over gRPC, each with the same clean four-layer structure.",
      "Thundering-herd reads collapsed into one database query, with rate limiting at the gateway.",
      "Idempotency locks on every submission and payment, so nothing is ever recorded or charged twice.",
    ],
    result: "Handles nationwide spikes on a self-hosted two-node cluster, at near-zero cloud cost.",
    stack: ["Go", "gRPC", "Kong", "PostgreSQL", "Redis", "K3s"],
  },
  {
    slug: "oakebase",
    name: "Oakebase",
    kind: "Financial ERP core",
    group: "commerce",
    line: "Double-entry accounting and inventory, guarded by 1,715 automated tests.",
    figure: "1,715 tests",
    metrics: ["11 enforced modules", "1,715 automated tests", "Ledger exact to 4 decimals"],
    problem:
      "In an ERP, one race between a credit check, a stock reservation and a ledger entry becomes an unexplainable month-end gap.",
    built: [
      "Purchasing, sales, inventory and accounting as 11 modules with boundaries enforced at compile time.",
      "Credit checks, stock reservations and ledger postings inside single transactions, with optimistic locking.",
      "Deliberate race tests that prove the trial balance stays at zero under concurrency.",
    ],
    result: "Every commit runs 539 unit and 1,176 integration tests against real PostgreSQL.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Testcontainers", "ArchUnit"],
  },
  {
    slug: "codex-intelligence",
    name: "Codex Intelligence",
    kind: "AI developer tooling",
    group: "ai",
    line: "Codebase intelligence that makes AI agents safe for Odoo migrations.",
    figure: "Under 100 ms",
    metrics: ["25,000+ files indexed", "612 modules", "Under 100 ms retrieval"],
    problem:
      "An Odoo partner lost its slowest hours to version migrations, because coding assistants invented APIs they could not see.",
    built: [
      "25,000+ source files across 612 modules parsed into 56,000+ searchable code blocks.",
      "Hybrid semantic and keyword search in Qdrant that answers in under 100 ms.",
      "An MCP server that lets Claude Code and similar agents check real behaviour before writing code.",
    ],
    result: "Repetitive migrations became a grounded, AI-assisted pipeline that client teams use every day.",
    stack: ["Python", "FastAPI", "Qdrant", "MCP", "Next.js"],
  },
  {
    slug: "sprinklare",
    name: "Sprinklare",
    kind: "Conversational commerce",
    group: "ai",
    line: "WhatsApp and Messenger selling, grounded in live stock.",
    figure: "Chat to order",
    metrics: ["WhatsApp and Messenger", "Live stock checks", "Automated fulfilment"],
    problem:
      "Growing shops lose sales in unread messages, and ungrounded chatbots promise discounts or stock that does not exist.",
    built: [
      "Intent parsing paired with retrieval over live inventory, so every reply quotes real prices and stock.",
      "Buyers guided from first question to confirmed order inside the chat.",
      "Stock, CRM and sales reporting kept in sync through event-driven workflows.",
    ],
    result: "Customers go from first message to fulfilled order with no one at the keyboard.",
    stack: ["Python", "Django", "FastAPI", "Gemini", "n8n", "MongoDB"],
  },
  {
    slug: "amardera",
    name: "Amardera",
    kind: "Co-living finance",
    group: "commerce",
    line: "Real-time billing for shared housing: rent, utilities and meals.",
    figure: "Real-time billing",
    metrics: ["Idempotent billing runs", "Role-based access", "Auditable ledgers"],
    problem:
      "Co-living operators split changing rent, utilities and meal costs across dozens of residents. One stale number becomes a dispute.",
    built: [
      "A Go backend computing ledgers in real time with idempotent batch writes.",
      "Google sign-in verified on the server, with fine-grained roles per operator.",
      "Request tracing and cache invalidation that keep every screen consistent.",
    ],
    result: "Billing, roles and reconciliation in one dependable platform.",
    stack: ["Go", "Gin", "MongoDB", "React Query", "OAuth2"],
  },
];

export const systemBySlug = (slug: string) => systems.find((s) => s.slug === slug);

export const liveSites = [
  { domain: "zendevz.com", shot: "zendevz", what: "Community cloud" },
  { domain: "rokomferi.com", shot: "rokomferi", what: "Retail on Kommerz" },
  { domain: "valancis.com", shot: "valancis", what: "Retail on Kommerz" },
  { domain: "goowali.com", shot: "goowali", what: "Subscription commerce" },
  { domain: "agnosgroup.com", shot: "agnosgroup", what: "Agnos Limited" },
  { domain: "deltaflowlab.com", shot: "deltaflowlab", what: "AI product studio" },
  { domain: "vectordynamic.com", shot: "vectordynamic", what: "Software consultancy" },
] as const;

/* ZenDevz Cloud, part by part */
export type Subsystem = { id: string; name: string; role: string; text: string; points: string[]; stack: string[] };

export const subsystems: Subsystem[] = [
  {
    id: "zencloud",
    name: "Zencloud",
    role: "Customer console",
    text: "Where customers launch VMs and K3s nodes, watch live telemetry, manage SSH keys and publish routes.",
    points: [
      "Server-rendered, so privileged data never reaches the browser.",
      "Navigation and features driven by backend contracts, changeable without a redeploy.",
    ],
    stack: ["Next.js", "TypeScript"],
  },
  {
    id: "zenith",
    name: "Zenith",
    role: "Admin console",
    text: "The operators' control room: accounts, quotas, fleet health and exposure approvals.",
    points: [
      "Roles and tokens checked at the edge before any admin route runs.",
      "Approve, reject or pause public exposure across tenants in one queue.",
    ],
    stack: ["Next.js", "Edge Middleware"],
  },
  {
    id: "zenager",
    name: "Zenager",
    role: "Control plane",
    text: "Records what each tenant wants and moves the fleet towards it, even when machines reboot mid-operation.",
    points: [
      "Desired-state convergence: intent is written once, hosts reconcile locally.",
      "User sessions and machine keys kept apart at the API boundary.",
    ],
    stack: ["Go", "PostgreSQL", "gRPC"],
  },
  {
    id: "zenvault",
    name: "Zenvault",
    role: "Backups",
    text: "Scheduled snapshots of databases, disks and object stores, with automatic restore checks.",
    points: [
      "Point-in-time recovery across PostgreSQL, block storage and S3.",
      "Its own credentials and audit log, isolated from the control plane.",
    ],
    stack: ["Go", "gRPC", "PostgreSQL"],
  },
  {
    id: "zctl",
    name: "zctl",
    role: "Host agent",
    text: "A small Go daemon that turns a contributor's Linux or Mac into schedulable cloud capacity.",
    points: [
      "Self-heals from reboots, killed processes and VM drift.",
      "KVM on Linux, Virtualization.framework on macOS, behind one interface.",
    ],
    stack: ["Go", "KVM", "cloud-init"],
  },
  {
    id: "znet",
    name: "Znet",
    role: "Mesh network",
    text: "An encrypted private network linking every host across homes, offices and regions.",
    points: [
      "Self-hosted WireGuard coordination with custom relays through strict NATs.",
      "SSH bound to identity, so no private keys are scattered across the fleet.",
    ],
    stack: ["WireGuard", "Headscale"],
  },
  {
    id: "zenoxy",
    name: "Zenoxy",
    role: "Edge proxy",
    text: "The public front door. Routes web and SSH traffic to private VMs without opening inbound ports.",
    points: [
      "HTTP and raw SSH forwarding in one Go binary.",
      "Sub-millisecond route lookups and strict allowlists against open-proxy abuse.",
    ],
    stack: ["Go", "PostgreSQL"],
  },
];

export const operations = [
  "Every network, firewall rule and permission defined in Terraform and reviewed.",
  "Tests, image builds and zero-downtime deploys run in GitHub Actions.",
  "Prometheus and Grafana alert before customers feel a problem.",
  "Least-privilege IAM and managed secrets. No static credentials.",
];

export const toolkit = [
  { area: "Languages", items: ["Go", "Java", "Python", "TypeScript", "SQL"] },
  { area: "Backend", items: ["Spring Boot", "gRPC", "FastAPI", "Django", "Kafka", "RabbitMQ"] },
  { area: "Data", items: ["PostgreSQL", "Redis", "MongoDB", "Qdrant"] },
  { area: "Infrastructure", items: ["AWS", "Kubernetes", "Terraform", "Docker", "KVM", "WireGuard"] },
  { area: "Delivery", items: ["GitHub Actions", "Prometheus", "Grafana"] },
  { area: "AI", items: ["PyTorch", "RAG", "MCP", "Faster-Whisper", "scikit-learn"] },
  { area: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
];

/* ── Part III: research ─────────────────────────────────────────── */

export const themes = [
  { title: "Language models", text: "Bias across languages, and whether answers are true." },
  { title: "Medical imaging", text: "Learning from scarce, incomplete clinical data." },
  { title: "Industrial ML", text: "Fusing sensors to measure the physical world." },
];

export type Paper = {
  id: string;
  venue: string;
  year: string;
  status: "Published" | "Under review";
  role: "First author" | "Co-first author" | "Co-author";
  title: string;
  authors: string[];
  coFirst?: number;
  where: string;
  note: string;
  links?: { label: string; href: string }[];
};

export const papers: Paper[] = [
  {
    id: "acl-2026",
    venue: "ACL",
    year: "2026",
    status: "Published",
    role: "Co-first author",
    title:
      "Ready to Translate, Not to Represent? Bias and Performance Gaps in Multilingual LLMs Across Language Families and Domains",
    authors: [
      "Md. Faiyaz Abdullah Sayeedi",
      "Md. Mahbub Alam",
      "Subhey Sadi Rahman",
      "Md. Adnanul Islam",
      "Jannatul Ferdous Deepti",
      "Tasnim Mohiuddin",
      "Md. Mofijul Islam",
      "Swakkhar Shatabda",
    ],
    coFirst: 5,
    where: "Findings of ACL 2026",
    note: "Benchmarks open LLMs across 24 language pairs for bias. Grew out of my undergraduate thesis.",
    links: [
      { label: "ACL Anthology", href: "https://aclanthology.org/2026.findings-acl.68/" },
      { label: "arXiv", href: "https://arxiv.org/abs/2510.07877" },
      { label: "Code", href: "https://github.com/faiyazabdullah/TranslationTangles" },
    ],
  },
  {
    id: "air-2026",
    venue: "AIR",
    year: "2026",
    status: "Published",
    role: "Co-author",
    title: "Hallucination to truth: a review of fact-checking and factuality evaluation in large language models",
    authors: [
      "Subhey Sadi Rahman",
      "Md. Adnanul Islam",
      "Md. Mahbub Alam",
      "Musarrat Zeba",
      "Md. Abdur Rahman",
      "Sadia Sultana Chowa",
      "Mohaimenul Azam Khan Raiaan",
      "Sami Azam",
    ],
    where: "Artificial Intelligence Review, Springer Nature",
    note: "A survey of automated fact-checking and hallucination evaluation, 2020 to 2025.",
    links: [
      { label: "Springer", href: "https://doi.org/10.1007/s10462-025-11454-w" },
      { label: "arXiv", href: "https://arxiv.org/abs/2508.03860" },
    ],
  },
  {
    id: "ijis-2026",
    venue: "IJIS",
    year: "2026",
    status: "Published",
    role: "First author",
    title:
      "Quantitative Measurement of Parkinson Disease Progression Using DaTscan Radiomics and Clinical Features With a Machine Learning–Based Approach",
    authors: [
      "Md. Mahbub Alam",
      "Subhey Sadi Rahman",
      "Sadia Sultana Chowa",
      "Md. Abdur Rahman",
      "Md. Rafiqul Islam",
      "Sami Azam",
    ],
    where: "International Journal of Intelligent Systems, Wiley",
    note: "Measuring Parkinson's progression from DaTscan radiomics and clinical features.",
    links: [{ label: "Wiley", href: "https://doi.org/10.1155/int/5547118" }],
  },
  {
    id: "eaai",
    venue: "EAAI",
    year: "2026",
    status: "Under review",
    role: "Co-author",
    title:
      "Medical Contrastive Language-Image Pretraining-guided Network for Text-Promptable Reasoning-Based Medical Image Segmentation with Multi-Modal Semantic Alignment Loss and a Cross-Anatomy Dataset",
    authors: [
      "Md. Adnanul Islam",
      "Md. Mahbub Alam",
      "Subhey Sadi Rahman",
      "Debopom Sutradhar",
      "Nur Mohammad Fahad",
      "Saddam Mukta",
      "Md Rafiqul Islam",
      "Yan Zhang",
      "Asif Karim",
    ],
    where: "Engineering Applications of Artificial Intelligence, Elsevier",
    note: "Segmenting medical images from a text prompt, across anatomies.",
  },
  {
    id: "ieee-tbd",
    venue: "IEEE TBD",
    year: "2026",
    status: "Under review",
    role: "Co-author",
    title:
      "Learning to Weigh Waste: A Physics-Informed Multimodal Fusion Framework and Large-Scale Dataset for Commercial and Industrial Applications",
    authors: [
      "Md. Adnanul Islam",
      "Wasimul Karim",
      "Md. Mahbub Alam",
      "Subhey Sadi Rahman",
      "Md. Abdur Rahman",
      "Arefin Ittesafun Abian",
      "Mohaimenul Azam Khan Raiaan",
      "Kheng Cher Yeo",
      "Deepika Mathur",
      "Sami Azam",
    ],
    where: "IEEE Transactions on Big Data",
    note: "Estimating waste weight by fusing several sensors with physics.",
  },
  {
    id: "cais",
    venue: "CAIS",
    year: "2026",
    status: "Under review",
    role: "Co-author",
    title:
      "METAL: Meta Enhanced Brain Tumor Segmentation with Partial MRI Modalities Through Adaptive Fusion and Bi Level Optimization",
    authors: [
      "Md. Abdur Rahman",
      "Arefin Ittesafun Abian",
      "Md. Mahbub Alam",
      "Saddam Mukta",
      "Shoib Ahmed Shourav",
      "Sami Azam",
    ],
    where: "Complex & Intelligent Systems, Springer",
    note: "Brain tumour segmentation when some MRI scans are missing.",
  },
];

/* ── Roles: each lives in its part, and all of them in the record ── */

export type Role = {
  id: string;
  part: PartId;
  org: string;
  title: string;
  when: string;
  current?: boolean;
  summary: string;
  highlights: string[];
};

export const roles: Role[] = [
  {
    id: "agnos",
    part: "founder",
    org: "Agnos Limited",
    title: "Founder",
    when: "Present",
    current: true,
    summary: "Runs client delivery end to end: requirements with owners, architecture, build and operation.",
    highlights: [
      "Requirements taken directly from the people who own the business.",
      "Commerce engines, ERPs, exam platforms and applied AI delivered for clients.",
    ],
  },
  {
    id: "zendevz",
    part: "founder",
    org: "ZenDevz",
    title: "Co-founder and architect",
    when: "Aug 2025 – present",
    current: true,
    summary: "Co-founded the company and architected the cloud, from host agent to network.",
    highlights: [
      "Wrote zctl, the Go agent that runs VMs on contributed hardware.",
      "Designed the zero-trust network: WireGuard, Headscale, an edge proxy and K3s.",
      "Runs production on AWS with Terraform, CI/CD, Prometheus and Grafana.",
    ],
  },
  {
    id: "metamorphosis",
    part: "engineer",
    org: "Metamorphosis",
    title: "Machine learning engineer",
    when: "Sep 2025 – Mar 2026",
    summary: "AI tooling and production infrastructure for a team that migrates Odoo systems.",
    highlights: [
      "Built the retrieval system behind Codex Intelligence: under 100 ms across 25,000+ files.",
      "Built a code assistant and n8n automations that raised team output.",
      "Ran AWS workloads, CI/CD, backups and monitoring.",
    ],
  },
  {
    id: "iar",
    part: "researcher",
    org: "Institute of Advanced Research, UIU",
    title: "Research assistant",
    when: "May 2025 – Apr 2026",
    summary: "Meta-learning for medical image segmentation, where labelled data is scarce.",
    highlights: [
      "Implemented meta-learning algorithms and benchmarked them against established baselines.",
      "Trained few-shot segmentation networks in PyTorch.",
    ],
  },
];

export const roleHref = (r: Role) => `${partOf(r.part).href}#${r.id}`;

/* ── Part IV: the person ────────────────────────────────────────── */

export const bio = [
  "I live and work in Dhaka. I studied Computer Science and Engineering at United International University and graduated in 2024, the year I won its Capstone Project Competition.",
  "My undergraduate thesis became a paper at ACL 2026. Since then I have worked across research, engineering and two companies of my own.",
];

export const education = {
  degree: "BSc, Computer Science and Engineering",
  school: "United International University, Dhaka",
  year: "2024",
  details: ["GPA 3.62 of 4.00", "Champion, Capstone Project Competition 2024", "Thesis published at Findings of ACL 2026"],
};

export const principles = [
  { title: "Find the rule that cannot break", text: "Then build the system so it cannot be broken.", href: "/engineer/oakebase" },
  { title: "Run what I ship", text: "Operating a system changes how I design it.", href: "/engineer/zendevz" },
  { title: "Talk to the owner", text: "The best requirements come from the person who pays.", href: "/engineer/kommerz" },
] as const;

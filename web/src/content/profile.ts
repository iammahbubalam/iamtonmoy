/* All site content lives here. Edit text in this file; pages only lay it out. */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://iammahbubalam.me",
  name: "Mahbub Alam",
  fullName: "Md. Mahbub Alam",
  role: "Founder, engineer and researcher",
  email: "mdmahbubnirjon@gmail.com",
  cv: "/md-mahbub-alam-cv.pdf",
  agnos: "https://www.agnosgroup.com/",
  zendevz: "https://zendevz.com/",
  goowali: "https://goowali.com/",
  /** Public profiles; these are also the `sameAs` links in the page's structured data. */
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/iammahbubalam" },
    { id: "github", label: "GitHub", href: "https://github.com/iammahbubalam" },
    { id: "scholar", label: "Google Scholar", href: "https://scholar.google.com/citations?user=a30RowgAAAAJ" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Iammahbubalam" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/iammahbubalam_/" },
  ],
  /** The way to message him directly. It replaces the phone number: a chat link by username. */
  whatsapp: { id: "whatsapp", label: "WhatsApp", username: "iammamhbubnirjon", href: "https://wa.me/iammamhbubnirjon" },
} as const;

export type SocialId = (typeof site.socials)[number]["id"] | typeof site.whatsapp.id;

export const intro = "I help businesses grow with custom software, automation, applied AI and marketing that brings in leads.";

/* ── The four parts ─────────────────────────────────────────────── */

export type PartId = "founder" | "engineer" | "researcher" | "person";

export type Part = {
  id: PartId;
  n: "I" | "II" | "III" | "IV";
  title: string;
  nav: string;
  href: "/founder" | "/engineer" | "/researcher" | "/person";
  lead: string;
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
    lead: "Three companies: a studio that builds systems for businesses, a sovereign cloud platform, and a fresh milk business.",
    items: ["Agnos Limited", "ZenDevz", "Goowali"],
    roles: [
      { title: "Director", org: "Agnos Limited", when: "2026 – present", current: true },
      { title: "Co-founder and system designer", org: "ZenDevz", when: "2025 – present", current: true },
      { title: "Co-founder", org: "Goowali", when: "2026 – present", current: true },
    ],
    proof: [
      { value: "3,500+", label: "people use ZenDevz today" },
    ],
  },
  {
    id: "engineer",
    n: "II",
    title: "The engineer",
    nav: "Engineer",
    href: "/engineer",
    lead: "Backends that hold up under load, money and failure, and the infrastructure underneath them.",
    items: ["ZenDevz Cloud", "Oakebase", "Preepify", "Rokomferi"],
    roles: [
      { title: "Core platform engineer", org: "ZenDevz", when: "2025 – present", current: true, ref: "zendevz" },
      { title: "Machine learning engineer", org: "Metamorphosis", when: "2025 – 2026", ref: "metamorphosis" },
    ],
    proof: [
      { value: "3,500+", label: "people use ZenDevz today" },
      { value: "1,715", label: "automated tests guard Oakebase" },
    ],
  },
  {
    id: "researcher",
    n: "III",
    title: "The researcher",
    nav: "Researcher",
    href: "/researcher",
    lead: "Where machine learning lets people down: unfair language models, unreliable answers, scarce medical data.",
    items: ["ACL 2026", "AIR 2026", "IJIS 2026", "EAAI 2026", "IEEE TBD 2026", "CAIS 2026"],
    roles: [
      { title: "Research assistant", org: "Institute of Advanced Research, UIU", when: "2024 – 2025", ref: "iar" },
    ],
    proof: [
      { value: "ACL 2026", label: "co-first author, Findings of ACL" },
    ],
  },
  {
    id: "person",
    n: "IV",
    title: "The person",
    nav: "Person",
    href: "/person",
    lead: "From a first line of JavaScript in 2020 to research, cloud systems and companies.",
    items: ["Agnos Limited", "ZenDevz", "Goowali", "Metamorphosis", "Institute of Advanced Research", "UIU, class of 2024"],
    roles: [
      { title: "BSc, Computer Science and Engineering", org: "United International University", when: "2024" },
      { title: "Champion, Capstone Project Competition", org: "UIU", when: "2024" },
    ],
    proof: [
      { value: "Champion", label: "Capstone Project Competition, 2024" },
      { value: "ACL 2026", label: "undergraduate thesis published" },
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
    role: "Director",
    domain: "agnosgroup.com",
    href: site.agnos,
    shot: "agnosgroup",
    line: "A limited company, and a software engineering and AI studio. A business brings the problem; we scope it, build it and run it.",
    points: [
      { title: "Platforms", text: "Commerce engines, ERPs, high-traffic exam systems." },
      { title: "Applied AI", text: "Grounded in your own data, self-hosted where it matters." },
      { title: "Operations", text: "Infrastructure that is run, monitored and backed up." },
    ],
  },
  {
    id: "zendevz",
    name: "ZenDevz",
    role: "Co-founder and system designer",
    domain: "zendevz.com",
    href: site.zendevz,
    shot: "zendevz",
    line: "A sovereign cloud platform: distributed, decentralized and democratized, made from computers that would otherwise sit idle. I co-founded it and designed the system as its core platform engineer, and it is live today.",
    points: [
      { title: "Contributors", text: "Lend a spare Linux or Mac machine. It becomes cloud capacity." },
      { title: "Customers", text: "Run virtual machines and Kubernetes from a web console." },
      { title: "Security", text: "An encrypted mesh. No contributor opens a single port." },
    ],
  },
  {
    id: "goowali",
    name: "Goowali",
    role: "Co-founder",
    domain: "goowali.com",
    href: site.goowali,
    shot: "goowali",
    line: "Fresh milk on its own supply chain, ordered by subscription or in bulk. A sister concern of Agnos Limited.",
    points: [
      { title: "Supply chain", text: "Its own, from source to customer." },
      { title: "Subscriptions", text: "Recurring home delivery, ordered online." },
      { title: "Bulk supply", text: "Larger orders, taken the same way." },
    ],
  },
] as const;

export const projectSteps = [
  { title: "Send a brief", text: "What the business does, what is not working, and when you need it." },
  { title: "Get an honest read", text: "I reply myself, on architecture, scope and fit." },
  { title: "Build and run", text: "Agnos scopes it in writing, builds it and runs it." },
];

/* ── Part II: systems ───────────────────────────────────────────── */

/* Four systems, the complex ones that are his own. Company sites are web design, below. */

export type System = {
  slug: string;
  name: string;
  kind: string;
  line: string;
  /** Proof shown under the title: a value and what it counts. Often none. */
  metrics: { value: string; label: string }[];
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
    kind: "Sovereign cloud platform",
    line: "Managed Kubernetes and virtual machines on contributed hardware.",
    metrics: [{ value: "3,500+", label: "people use it today" }],
    problem: "",
    built: [],
    result: "",
    stack: ["Go", "PostgreSQL", "gRPC", "KVM", "WireGuard", "K3s", "Next.js"],
    shots: ["zendevz"],
  },
  {
    slug: "oakebase",
    name: "Oakebase",
    kind: "Multi-organization ERP",
    line: "Purchasing, sales, inventory and double-entry accounting across organizations, built so the books balance under concurrency.",
    metrics: [{ value: "1,715", label: "automated tests, run on every commit" }],
    problem:
      "In an ERP, one race between a credit check, a stock reservation and a ledger entry becomes an unexplainable month-end gap.",
    built: [
      "Purchasing, sales, inventory and accounting as separate modules, with boundaries enforced at compile time.",
      "Credit checks, stock reservations and ledger postings inside single transactions, with optimistic locking.",
      "Deliberate race tests that prove the trial balance stays at zero under concurrency.",
    ],
    result: "Every commit runs 539 unit and 1,176 integration tests against real PostgreSQL.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Testcontainers", "ArchUnit"],
  },
  {
    slug: "preepify",
    name: "Preepify",
    kind: "High-concurrency exam platform",
    line: "Built for every student starting the same exam in the same second.",
    metrics: [],
    problem:
      "National mock exams unlock at one timestamp. Every student hits it at once, on mobile networks that drop mid-payment.",
    built: [
      "A Go monorepo of services that talk only over gRPC, each with the same clean four-layer structure.",
      "Thundering-herd reads collapsed into one database query, with rate limiting at the gateway.",
      "Idempotency locks on every submission and payment, so nothing is ever recorded or charged twice.",
    ],
    result: "Handles nationwide spikes on a self-hosted two-node cluster, at near-zero cloud cost.",
    stack: ["Go", "gRPC", "Kong", "PostgreSQL", "Redis", "K3s"],
  },
  {
    slug: "rokomferi",
    name: "Rokomferi",
    kind: "E-commerce platform, built from scratch",
    line: "My own online store, on a commerce engine I wrote from scratch.",
    metrics: [],
    problem:
      "Whatever a shop sells, the mechanics are the same: a catalogue, orders, inventory, pricing and fulfilment, run by an owner who has no developer on hand.",
    built: [
      "A domain-driven Go and PostgreSQL core whose catalogue handles any product type without forking.",
      "A Next.js storefront with a full admin and CMS, kept fast with Redis and TanStack Query.",
      "Catalogue search on the storefront, shaped with the shop owners who use it.",
    ],
    result: "Live at rokomferi.com, a business I own. The same core also runs a second client's store, re-skinned instead of rebuilt.",
    stack: ["Go", "Next.js", "PostgreSQL", "Redis", "TanStack Query"],
    shots: ["rokomferi"],
  },
];

export const systemBySlug = (slug: string) => systems.find((s) => s.slug === slug);

/* What he built and runs: the home page's live list. */
export const liveSites = [
  { domain: "zendevz.com", shot: "zendevz", what: "Sovereign cloud platform" },
  { domain: "rokomferi.com", shot: "rokomferi", what: "E-commerce, from scratch" },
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

/*
 * Technical skills. `major` is what he builds with most, shown darker; `also` is the rest he has
 * worked with. Keep major to five or fewer per area, so the weight stays meaningful.
 */
export const toolkit = [
  { area: "Languages", major: ["Go", "Java", "Python", "TypeScript"], also: ["SQL", "Bash", "JavaScript"] },
  {
    area: "Backend",
    major: ["Spring Boot", "gRPC", "FastAPI", "Kong"],
    also: ["Gin", "Chi", "Django", "Express.js", "Protocol Buffers", "Kafka", "RabbitMQ"],
  },
  {
    area: "Architecture",
    major: ["Distributed systems", "Multi-tenancy", "Domain-driven design"],
    also: ["Microservices", "Modular monolith", "Event-driven", "Clean architecture"],
  },
  { area: "Data", major: ["PostgreSQL", "Redis", "MongoDB"], also: ["MySQL", "Qdrant", "Flyway"] },
  {
    area: "Cloud and infrastructure",
    major: ["Kubernetes", "AWS", "Terraform", "Docker", "KVM"],
    also: ["K3s", "EKS", "Google Cloud", "Linux", "Caddy", "Vercel"],
  },
  { area: "Networking and security", major: ["WireGuard", "OAuth2", "JWT"], also: ["Headscale", "mTLS", "OIDC", "RBAC"] },
  { area: "Delivery and observability", major: ["GitHub Actions", "Prometheus", "Grafana"], also: ["Loki", "Kustomize", "GitOps", "Git"] },
  {
    area: "AI and machine learning",
    major: ["PyTorch", "RAG", "MCP", "Faster-Whisper"],
    also: ["scikit-learn", "TensorFlow", "Gemini", "OpenAI APIs", "LiveKit", "Twilio", "WebRTC"],
  },
  { area: "Frontend", major: ["Next.js", "React", "Tailwind CSS"], also: ["TanStack Query", "HTML5", "CSS3"] },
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
    title: "Director",
    when: "Apr 2026 – present",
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
    title: "Co-founder and system designer",
    when: "Aug 2025 – present",
    current: true,
    summary: "Co-founded the platform and designed its system as core platform engineer: a sovereign cloud, distributed, decentralized and democratized, from host agent to network.",
    highlights: [
      "Wrote zctl, the Go agent that runs VMs on contributed hardware.",
      "Designed the zero-trust network: WireGuard, Headscale, an edge proxy and K3s.",
      "Runs production on AWS with Terraform, CI/CD, Prometheus and Grafana.",
    ],
  },
  {
    id: "goowali",
    part: "founder",
    org: "Goowali",
    title: "Co-founder",
    when: "Apr 2026 – present",
    current: true,
    summary: "Co-founded a fresh milk business with its own supply chain, a sister concern of Agnos Limited.",
    highlights: ["Fresh milk delivered on Goowali's own supply chain, by subscription or in bulk."],
  },
  {
    id: "metamorphosis",
    part: "engineer",
    org: "Metamorphosis",
    title: "Machine learning engineer",
    when: "Jul 2025 – Mar 2026",
    summary: "AI tooling and production infrastructure for a team that migrates Odoo systems.",
    highlights: [
      "Built the retrieval system behind Codex Intelligence, which gives coding agents grounded search across a whole Odoo estate.",
      "Built a code assistant and n8n automations that raised team output.",
      "Ran AWS workloads, CI/CD, backups and monitoring.",
    ],
  },
  {
    id: "iar",
    part: "researcher",
    org: "Institute of Advanced Research, UIU",
    title: "Research assistant",
    when: "May 2024 – Apr 2025",
    summary: "Meta-learning for medical image segmentation, where labelled data is scarce.",
    highlights: [
      "Implemented meta-learning algorithms and benchmarked them against established baselines.",
      "Trained few-shot segmentation networks in PyTorch.",
    ],
  },
];

export const roleHref = (r: Role) => `${partOf(r.part).href}#${r.id}`;

/* ── Part IV: the person ────────────────────────────────────────── */

/*
 * The story, told in his own order and as he gave it: business first, code second, research third,
 * the cloud fourth, and the companies that join them. No place is named; where a university needs
 * its location, `education.address` carries the address and nothing else does.
 */
export const story = [
  "After my HSC in 2019 I knew what I wanted to be: a businessman. I tried one business after another, and a lot of them failed. That wish has never left me.",
  "Then Covid shut everything down, and in September 2020 I started learning to program. I began with JavaScript, which is not the easiest first language. After a while I moved to C, because I wanted to understand the fundamentals, not only use them.",
  "In June 2021 I was admitted to Computer Science and Engineering at United International University. Once the basics were solid I learned Java in depth, and I never really left it. Whatever I explored, whatever I built or maintained, I wrote it in Java, and Spring Boot became my favourite framework. I was never a competitive programmer. From the first day I cared about products: building something that works for a real person.",
  "In my third year I joined a research group guided by Dr. Sami Azam, a professor at Charles Darwin University. I worked almost eighteen hours a day. I learned machine learning and deep learning properly, then large language models and multimodal ones, image processing, and how a transformer works inside. My undergraduate thesis became a paper at ACL 2026.",
  "In my last year I fell for Go and cloud native systems, and learned Go in depth. I am a member of a Go community, and there we built ZenDevz to solve the live lab problem its members had. I am one of its co-founders, and I designed the system.",
  "Through all of it, business never left my mind. In 2026 we founded Agnos Limited, and then Goowali.",
  "I am not successful yet. I know that. But I am sure I will be one day, inshallah, and I am not quitting. I trust Allah, and Allah is the best of planners.",
];

export const education = {
  degree: "BSc, Computer Science and Engineering",
  school: "United International University",
  /** The university's own address, given once, here. */
  address: { street: "United City, Madani Avenue, Badda", city: "Dhaka", postalCode: "1212", country: "Bangladesh" },
  year: "2024",
  details: ["GPA 3.62 of 4.00", "Champion, Capstone Project Competition 2024", "Thesis published at Findings of ACL 2026"],
};

/** WakaTime: coding time since April 2022. It only counts part of the time he actually writes code. */
export const wakatime = {
  href: "https://wakatime.com/@747764c1-1812-4199-a3fb-25cb1b7500ce",
  badge: "https://wakatime.com/badge/user/747764c1-1812-4199-a3fb-25cb1b7500ce.svg",
  alt: "Total time coded since Apr 17 2022",
};

export const principles = [
  { title: "Find the rule that cannot break", text: "Then build the system so it cannot be broken.", href: "/engineer/oakebase" },
  { title: "Run what I ship", text: "Operating a system changes how I design it.", href: "/engineer/zendevz" },
  { title: "Talk to the owner", text: "The best requirements come from the person who pays.", href: "/engineer/rokomferi" },
] as const;

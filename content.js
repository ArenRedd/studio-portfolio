/* ============================================================
   All hero copy lives here — edit text freely without touching
   animation logic (script.js) or presentation (styles.css).
   index.html carries the same strings as a no-JS fallback.
   ============================================================ */
const heroContent = {
  nav: [
    { label: "Work", href: "#work", active: true },
    { label: "About", href: "#section-03" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#method" },
    { label: "Contact", href: "#contact" },
  ],

  cta: { label: "Let’s Talk", href: "#contact" },

  headline: "Anandram",
  role: ["Cloud &", "Security Engineer"],
  meta: ["AWS", "Sec", "Code"],

  notification: {
    name: "Anandram",
    time: "now",
    lead: "Cloud &",
    message: "security engineer — building secure AWS and automated systems.",
  },

  section2: {
    sideLeft: ["Anandram Studio", "Security."],
    sideRight: ["Precision.", "Security."],
  },

  /* My Works — add projects here (image + metadata per card); the Works
     carousel builds itself from this array. `teaser: true` cards are
     decorative edge slices and never become the active project. */
  works: {
    brand: "Anandram Studio",
    projects: [
      { key: "threat-engine", name: "ThreatML",    img: "assets/work-threat.jpg",  w: 1152, h: 864,
        cat: "AI · Security",  year: "2026", accent: "#4da3ff",
        title: "AI Threat Detection Engine with Sub-ms ONNX Inference" },
      { key: "soc-lab",       name: "SOC AutoLab", img: "assets/work-soc.jpg",     w: 1024, h: 1024,
        cat: "SIEM · SOAR",    year: "2026", accent: "#a8e063",
        title: "Automated SOC Pipeline with Wazuh, Shuffle & TheHive" },
      { key: "aws-guard-ir",  name: "AWS GuardIR", img: "assets/work-aws-ir.jpg",  w: 900, h: 1080,
        cat: "AWS · Security", year: "2026", accent: "#f28b3c",
        title: "Automated Incident Response via GuardDuty & Lambda" },
    ],
  },

  /* ---- BIG ROBOT section (the original large Nexbot experience) ----
     All copy is editable here; the 3D and the scroll journey never
     touch these strings. */
  bigRobot: {
    labels: { left: "CS Cybersecurity Student", right: "Cloud · Security Engineering" },
    eyebrow: "( 05 · The Mind )",
    titleLines: ["I build cloud infra that", "defends and scales cleanly."],
    description: "I like understanding what’s underneath the infrastructure — then automating how to defend it.",
    hint: "Scroll to move through the ideas.",

    /* the panels that travel through the 3D space — add or edit freely */
    techIdeas: [
      {
        no: "01",
        title: "AI & Threat Detection",
        description: "Building automated pipelines for detection, containment, and triage.",
        tags: ["AWS", "GuardDuty", "SIEM / SOAR", "ONNX ML", "Automation"],
      },
      {
        no: "02",
        title: "Cloud & IaC Systems",
        description: "Engineering multi-account AWS guardrails, Kubernetes meshes, and resilient IaC.",
        tags: ["Terraform", "Kubernetes", "Docker", "IAM Guardrails", "Linux", "CI/CD"],
      },
    ],

  },

  /* ---- EDITORIAL / SKILLS section (scroll-choreographed) ----
     The statement enters from the left, the skills from the right,
     one item at a time. Copy only — the timeline lives in script.js. */
  editorial: {
    eyebrow: "( 06 · The Method )",
    statement: ["Cloud is my canvas.", "Security is my engine."],
    note: "I’m focused on what happens when cloud architecture meets resilient security.",
    skills: {
      title: "I Work With",
      groups: [
        { name: "Languages", items: ["Python", "TypeScript", "Bash / HCL", "Go / C++"] },
        { name: "Cloud & Sec", items: ["AWS", "Terraform", "Kubernetes", "Docker", "Zero-Trust IAM"] },
        { name: "Tools", items: ["Git", "Linux", "Wazuh / SIEM", "PyTorch"] },
      ],
    },
    mindset: {
      title: "Audit → Build → Break → Harden",
      lines: [
        "I learn by building.",
        "I secure by automating.",
        "I test by breaking defenses.",
        "And I harden by tracing every weak link.",
      ],
    },
    exploring: {
      title: "Currently Exploring",
      items: [
        "Autonomous incident response",
        "Multi-node K3s agent meshes",
        "ML-driven threat detection",
        "Zero-trust AWS landing zones",
        "AI agents & MCP tooling",
      ],
    },
    ending: { lines: ["Still learning.", "Still securing.", "Still curious."], note: "And probably always will be." },
  },

  /* ---- SMALL ROBOT section (its own minimal chapter) ---- */
  smallRobot: {
    eyebrow: "( 06 · Still Curious )",
    titleLines: ["Always watching", "for the next threat."],
    description: "A quiet sentinel, paying close attention — the way I try to.",
    note: "Move your cursor · it follows",
  },

  /* ---- FOOTER ----
     Edit freely. `social` is empty on purpose: add entries like
     { label: "GitHub", href: "https://github.com/..." } and they
     appear automatically. Remove `email` if you would rather not
     publish an address. */
  footer: {
    eyebrow: "( 07 \u00b7 Contact )",
    headline: ["Let\u2019s build", "secure systems."],
    line: "Open to cloud, cybersecurity roles and hard infra problems.",
    email: "hello@anandram.me",
    emailLabel: "Say hello",
    columns: [
      {
        title: "Sections",
        items: [
          { label: "Hero", href: "#top" },
          { label: "Vision", href: "#work" },
          { label: "About", href: "#section-03" },
          { label: "Selected Works", href: "#projects" },
          { label: "The Mind", href: "#think" },
        ],
      },
      {
        title: "Method",
        items: [
          { label: "How I think", href: "#method" },
          { label: "What I work with", href: "#method" },
          { label: "Currently exploring", href: "#method" },
          { label: "Still curious", href: "#curious" },
        ],
      },
    ],
    social: [
      { label: "GitHub", href: "https://github.com/ArenRedd" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/anandram-mohan/" },
      { label: "anandram.me", href: "https://anandram.me" },
    ],
    legal: "\u00a9 2026 Anandram",
    note: "Built with code and security.",
    backToTop: "Back to top",
  },

  /* About Me chapter — replace these placeholder strings with the final copy. */
  about: {
    boxes: {
      who:   { title: "Who I Am",    sub: "Anandram — cloud & security engineer." },
      what:  { title: "What I Do",   sub: "AWS · Sec · Code" },
      think: { title: "How I Think", sub: "Audit · Design · Harden · Deploy · Defend" },
    },
    views: {
      who: {
        eyebrow: "01 — Who I Am",
        head: "Anandram",
        text: "Cybersecurity student & cloud builder — engineering secure AWS systems.",
      },
      what: {
        eyebrow: "02 — What I Do",
        head: "Cloud Into Security.",
        text: "Where cloud meets security engineering — AWS, SIEM/SOAR, IaC, Kubernetes, AI threat detection, and automation. Built with precision, driven by resilience.",
      },
      think: {
        eyebrow: "03 — How I Think",
        head: "“Secure by design from day one, always.”",
        text: "Audit · Design · Harden · Deploy · Defend.",
      },
    },
  },
};

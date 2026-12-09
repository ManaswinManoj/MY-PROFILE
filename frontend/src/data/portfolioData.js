// Portfolio data for Manaswin Manoj.
// Source of truth: Manaswin_Manoj_CV_PM.pdf (public/). Update this file to update the site.

export const personalInfo = {
  name: "Manaswin Manoj",
  title: "AI Product Manager",
  headline: "AI Product Manager | Fintech | Analytics",
  email: "manaswinmanoj1947@gmail.com",
  phone: "+91 8921198356",
  github: "https://github.com/ManaswinManoj",
  linkedin: "https://www.linkedin.com/in/manaswin-manoj-394aa51aa",
  resumeUrl: "/Manaswin_Manoj_CV_PM.pdf",
  resumeFileName: "Manaswin_Manoj_CV_PM.pdf",
  location: "Bangalore, India",
  summary:
    "AI Product Manager with 15+ months of fintech and AI product experience across five internships: digital payments, reconciliation, contract lifecycle management (CLM) and enterprise AI. Scrum Master for a 15-member cross-functional team, closed an enterprise deal with Hyperpure (Zomato), managed Netflix as a platinum customer and was POC for IEHP, Prudential and Cigna. Hands-on with LLMs, RAG, Agentic AI and ML."
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */
export const experiences = [
  {
    id: "melento",
    title: "Founder's Office – Product and Analytics Intern",
    company: "Melento (formerly SignDesk)",
    product: "CONTR.ACT CLM Platform",
    location: "Bangalore, India",
    dateRange: "Jun 2026 – Jul 2026",
    type: "Product",
    description:
      "Product and analytics in the founder's office of a contract lifecycle management (CLM) platform: enterprise accounts, AI roadmap and internal automation.",
    achievements: [
      "Managed Netflix (platinum customer): gathered enterprise requirements and unlocked the DigiSign wallet service for prepaid transactions; cut escalation resolution time from 24 hours to 3 hours (87% faster).",
      "Defined requirements for AI-powered clause extraction and risk flagging on the CONTR.ACT roadmap, reducing legal contract review time by 40%; scoped renewal/expiry alerts and role-based access controls (RBAC) for compliance.",
      "Built 2 internal AI automation tools (a lead generation pipeline and a resume analyser) with n8n and LLM APIs to cut manual sourcing and screening; drove forward deployment and onboarding of enterprise customers onto the CLM platform."
    ],
    technologies: ["CLM", "LLM APIs", "n8n", "RBAC", "Enterprise Onboarding"],
    metrics: [
      { label: "Faster escalations", value: "87%" },
      { label: "Less review time", value: "40%" },
      { label: "AI tools built", value: "2" }
    ],
    gradient: "from-rose-600 to-red-900",
    roles: ["recruiter", "pm", "explorer"]
  },
  {
    id: "onecap",
    title: "Product Manager Intern (Founder's Office)",
    company: "OneCap AI",
    product: "Fintech: Digital Payments and Reconciliation",
    location: "Bangalore, India",
    dateRange: "Feb 2026 – May 2026",
    type: "Product",
    description:
      "Owned the reconciliation module and ran delivery as Scrum Master for a fintech startup serving merchants and finance platforms.",
    achievements: [
      "Ran a proof of concept with Hyperpure (Zomato) through to deal closure: OneCap's 18th customer and highest order book.",
      "Spearheaded the reconciliation module for Amazon, Flipkart and Razorpay, reducing manual reconciliation effort by 60%; drove external deployment to merchants and finance platforms.",
      "Conducted 15 user interviews and authored a PRD with 30 user stories; defined CSAT, feature adoption and reconciliation accuracy as core product metrics.",
      "Acted as Scrum Master for a 15-member cross-functional team across 3 releases (stand-ups, sprint planning, backlog grooming in Jira/Confluence); built an internal BI tool and automated reporting pipelines with n8n, Make and Claude Code."
    ],
    technologies: ["PRD", "Jira", "Confluence", "n8n", "Make", "Claude Code", "Scrum"],
    metrics: [
      { label: "Less manual recon", value: "60%" },
      { label: "User interviews", value: "15" },
      { label: "Team size", value: "15" },
      { label: "Releases", value: "3" }
    ],
    gradient: "from-emerald-600 to-teal-900",
    roles: ["recruiter", "pm", "explorer"]
  },
  {
    id: "ushur",
    title: "AI Product and Data Analytics Intern",
    company: "Ushur AI",
    product: "Enterprise Customer Engagement Platform",
    location: "Bangalore, India",
    dateRange: "Jul 2025 – Jan 2026",
    type: "Product + Analytics",
    description:
      "AI product features and analytics for enterprise healthcare and insurance customers.",
    achievements: [
      "Managed AI-powered product features serving 50,000 users; shipped 5 feature releases with engineering and design.",
      "Served as primary POC for 3 enterprise healthcare and insurance accounts (IEHP, Prudential and Cigna) and owned escalation triage and resolution.",
      "Defined requirements for conversational analytics enabling NL-to-SQL queries, achieving 92% query accuracy.",
      "Analysed 100,000 customer interaction records to surface behavioural patterns that shaped the roadmap (Databricks, Sisense, Grafana, Kafka)."
    ],
    technologies: ["NL-to-SQL", "LLMs", "Databricks", "Sisense", "Grafana", "Kafka"],
    metrics: [
      { label: "Users served", value: "50K" },
      { label: "NL-to-SQL accuracy", value: "92%" },
      { label: "Releases shipped", value: "5" },
      { label: "Records analysed", value: "100K" }
    ],
    gradient: "from-sky-600 to-blue-900",
    roles: ["recruiter", "pm", "engineer", "explorer"]
  },
  {
    id: "drdo",
    title: "Deep Learning Research Intern",
    company: "DRDO",
    product: "Defence Research and Development Laboratory",
    location: "Bangalore, India",
    dateRange: "Mar 2025 – May 2025",
    type: "Research",
    description:
      "Deep learning research on radar imagery for defence intelligence.",
    achievements: [
      "Developed CNN models for ship classification from ISAR radar imagery with 95.6% accuracy across 10+ ship classes; shortlisted for integration into DRDO's defence intelligence evaluation pipeline.",
      "Built an end-to-end ML pipeline with a Flask REST API (ingestion, training, hyperparameter tuning, real-time inference) and cut inference time by 60% while holding accuracy above 95%; evaluated via precision-recall, confusion matrices and ROC."
    ],
    technologies: ["CNN", "Computer Vision", "TensorFlow", "Flask", "REST API"],
    metrics: [
      { label: "Accuracy", value: "95.6%" },
      { label: "Faster inference", value: "60%" },
      { label: "Ship classes", value: "10+" }
    ],
    gradient: "from-slate-600 to-slate-900",
    roles: ["recruiter", "engineer", "explorer"]
  },
  {
    id: "phoenix",
    title: "Machine Learning Product Intern",
    company: "Phoenix Solutions",
    product: "Predictive Maintenance Platform",
    location: "Bangalore, India",
    dateRange: "Jun 2024 – Aug 2024",
    type: "ML Product",
    description:
      "Requirements and ML for a predictive maintenance platform across manufacturing facilities.",
    achievements: [
      "Defined requirements and prioritised features for a predictive maintenance platform monitoring 50 industrial machines across manufacturing facilities.",
      "Integrated time-series ML with IoT sensor data for 92% failure prediction accuracy, cutting downtime by 40%; surfaced KPIs for all 50 machines in Tableau dashboards demoed to non-technical stakeholders."
    ],
    technologies: ["Time-series ML", "IoT", "Tableau", "Python"],
    metrics: [
      { label: "Machines", value: "50" },
      { label: "Failure prediction", value: "92%" },
      { label: "Less downtime", value: "40%" }
    ],
    gradient: "from-violet-600 to-purple-900",
    roles: ["recruiter", "pm", "engineer", "explorer"]
  }
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */
export const education = [
  {
    id: "mu",
    title: "PGP – Applied AI and Agentic Systems (AIAS)",
    institution: "Masters' Union",
    location: "Gurugram, India",
    dateRange: "Aug 2026 – Dec 2027",
    focus: "Postgraduate Programme",
    gradient: "from-amber-500 to-orange-800",
    icon: "GraduationCap"
  },
  {
    id: "btech",
    title: "B.Tech – Computer Science Engineering (AI & ML)",
    institution: "Dayananda Sagar University",
    location: "Bangalore, India",
    dateRange: "Aug 2022 – May 2026",
    focus: "ML, Deep Learning, MLOps, DSA, DBMS, Statistics",
    gradient: "from-emerald-500 to-emerald-800",
    icon: "GraduationCap"
  },
  {
    id: "isb",
    title: "Online Nano Degree – Product Management with AI and Generative AI",
    institution: "Indian School of Business (ISB)",
    location: "Online",
    dateRange: "Mar 2026 – Present",
    focus: "Product Management",
    gradient: "from-blue-500 to-indigo-800",
    icon: "Award"
  },
  {
    id: "bits",
    title: "Online Nano Degree – Product Management with Generative AI and Agentic AI",
    institution: "BITS School of Management",
    location: "Online",
    dateRange: "Jul 2025 – Feb 2026",
    focus: "Product Management",
    gradient: "from-cyan-500 to-cyan-800",
    icon: "Award"
  }
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */
export const projects = [
  {
    id: "upi-journey",
    title: "UPI User Behaviour and Journey Analysis",
    category: "Product Analytics | Funnel, Cohort and Journey Analysis",
    badge: "PM CASE STUDY",
    icon: "Route",
    gradient: "from-emerald-500 via-teal-700 to-slate-900",
    shortDescription: "Where do payments fail across UPI, wallets, cards and net banking?",
    description:
      "Analysed payment journeys across 4 channels (UPI, wallets, cards, net banking) end-to-end using funnel analytics, cohort analysis and journey mapping.",
    highlights: [
      "Mapped the end-to-end payment journey across 4 channels.",
      "Pinpointed 3 critical friction points; product recommendations lifted simulated transaction success rate by 18%."
    ],
    technologies: ["Funnel Analysis", "Cohort Analysis", "Journey Mapping", "SQL", "Python"],
    metrics: [
      { label: "Channels", value: "4" },
      { label: "Friction points", value: "3" },
      { label: "Simulated success lift", value: "+18%" }
    ],
    roles: ["recruiter", "pm", "explorer"]
  },
  {
    id: "fraud-detection",
    title: "Fraud Detection and Risk Analytics",
    category: "Digital Payments | ML, Feature Engineering, Real-time Scoring",
    badge: "FINTECH",
    icon: "ShieldCheck",
    gradient: "from-red-600 via-rose-800 to-slate-900",
    shortDescription: "Real-time fraud scoring on 100,000 digital payment transactions",
    description:
      "Built an end-to-end fraud detection model on 100,000 digital payment transactions, engineering features from transaction metadata, device signals and behavioural patterns.",
    highlights: [
      "Engineered features from transaction metadata, device signals and behavioural patterns.",
      "Deployed a real-time scoring pipeline with automated alerts, lowering the false positive rate for payment risk teams."
    ],
    technologies: ["Python", "XGBoost", "SMOTE", "Feature Engineering", "FastAPI"],
    metrics: [
      { label: "Transactions", value: "100K" },
      { label: "F1-score", value: "0.98" },
      { label: "Scoring", value: "Real-time" }
    ],
    roles: ["recruiter", "pm", "engineer", "explorer"]
  },
  {
    id: "sports-analytics",
    title: "AI Sports Analytics Platform",
    category: "Computer Vision | YOLO, Pose Estimation, Streamlit",
    badge: "AI BUILD",
    icon: "Activity",
    gradient: "from-orange-500 via-amber-700 to-slate-900",
    shortDescription: "Automated event detection and player tracking from match video",
    description:
      "Built a computer vision system combining YOLO object detection and pose estimation to automate event detection and player tracking from match video.",
    highlights: [
      "Combined YOLO object detection with pose estimation for player tracking.",
      "Delivered performance insights through a real-time Streamlit dashboard, cutting manual video analysis effort by 80%."
    ],
    technologies: ["YOLO", "Pose Estimation", "OpenCV", "PyTorch", "Streamlit"],
    metrics: [
      { label: "Less manual analysis", value: "80%" },
      { label: "Dashboard", value: "Real-time" }
    ],
    roles: ["recruiter", "engineer", "explorer"]
  },
  {
    id: "brain-tumor",
    title: "Brain Tumour Detection from MRI",
    category: "Medical AI | Deep Learning",
    badge: "AI BUILD",
    icon: "Brain",
    gradient: "from-fuchsia-600 via-purple-800 to-slate-900",
    shortDescription: "CNN and U-Net models for automated brain tumour detection",
    description:
      "Implemented CNN and U-Net architectures on MRI scans, with a diagnostic pipeline covering preprocessing, augmentation and model interpretability using Grad-CAM.",
    highlights: [
      "CNN classification plus U-Net segmentation.",
      "Grad-CAM explanations to make predictions interpretable."
    ],
    technologies: ["TensorFlow", "Keras", "U-Net", "CNN", "Grad-CAM"],
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Dice coefficient", value: "0.89" },
      { label: "Tumour types", value: "4" }
    ],
    roles: ["engineer", "explorer"]
  },
  {
    id: "lung-cancer",
    title: "Lung Cancer Detection System",
    category: "Medical AI | Ensemble Learning",
    badge: "AI BUILD",
    icon: "HeartPulse",
    gradient: "from-cyan-600 via-sky-800 to-slate-900",
    shortDescription: "Ensemble ML for early lung cancer detection",
    description:
      "Ensemble ML models (Random Forest, SVM, Neural Networks) with feature engineering, hyperparameter optimisation via GridSearchCV and SHAP explanations.",
    highlights: [
      "Ensemble of Random Forest, SVM and neural networks.",
      "SHAP for feature-level explanations."
    ],
    technologies: ["Scikit-learn", "XGBoost", "SVM", "TensorFlow", "SHAP"],
    metrics: [
      { label: "AUC-ROC", value: "0.97" },
      { label: "Accuracy", value: "96.5%" }
    ],
    roles: ["engineer", "explorer"]
  }
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */
export const skills = [
  {
    id: "product",
    category: "Product",
    icon: "Compass",
    gradient: "from-red-600 to-red-900",
    items: ["Product Roadmap", "PRD Writing", "User Stories", "Prioritisation", "OKRs", "Product Metrics (CSAT, Adoption)", "A/B Testing", "User Research", "Customer Interviews", "Journey Mapping", "Agile / Scrum", "Sprint Planning", "Backlog Grooming", "POC Delivery", "Enterprise Client Management", "Stakeholder Management"]
  },
  {
    id: "ai-ml",
    category: "AI / ML",
    icon: "Brain",
    gradient: "from-purple-600 to-purple-900",
    items: ["LLMs", "Generative AI", "Agentic AI", "RAG Pipelines", "LLM APIs", "Prompt Engineering", "AI Workflow Automation", "NL-to-SQL", "Machine Learning", "Deep Learning (CNNs)", "Computer Vision", "Reinforcement Learning (PPO)", "Digital Twins", "Speech Recognition (Whisper)", "Speaker Diarization"]
  },
  {
    id: "data",
    category: "Data & Analytics",
    icon: "BarChart3",
    gradient: "from-orange-500 to-orange-900",
    items: ["SQL", "Python (Pandas)", "EDA", "Statistical Analysis", "Data Visualisation", "Behavioural Analytics", "Funnel & Cohort Analysis", "Transaction Analytics", "Tableau", "Power BI"]
  },
  {
    id: "tools",
    category: "Tools & Tech",
    icon: "Wrench",
    gradient: "from-cyan-600 to-cyan-900",
    items: ["Jira", "Confluence", "Figma", "Notion", "n8n", "Make", "Claude Code", "Git/GitHub", "Docker", "Kafka", "Grafana", "Databricks", "Sisense", "Supabase", "AWS", "Flask", "PostgreSQL", "MongoDB"]
  },
  {
    id: "domain",
    category: "Domain",
    icon: "Landmark",
    gradient: "from-emerald-600 to-emerald-900",
    items: ["Fintech", "Digital Payments", "UPI", "Reconciliation", "Fraud Detection", "Contract Lifecycle Management", "Enterprise SaaS", "Compliance (RBAC)", "Health Insurance Analytics", "Claims Processing"]
  }
];

/* ------------------------------------------------------------------ */
/* Achievements, research, leadership, certifications                  */
/* ------------------------------------------------------------------ */
export const achievements = [
  {
    id: "iit-madras",
    title: "1st Place – IIT Madras ICON 2026",
    subtitle: "AI Research Competition · 1st of 160 teams",
    description:
      "Paper: \"Autonomous Supply Chain Optimization: A Sustainable Digital Twin Using Proximal Policy Optimization to Mitigate the Bullwhip Effect for Industry 5.0 Resilience\".",
    badge: "WINNER",
    metrics: ["1st of 160 teams", "80% less inventory variance", "PPO + Digital Twin"],
    gradient: "from-yellow-500 to-amber-700",
    icon: "Trophy",
    roles: ["recruiter", "pm", "engineer", "explorer"]
  },
  {
    id: "hyperpure",
    title: "Enterprise Deal Closed – Hyperpure (Zomato)",
    subtitle: "OneCap AI · 2026",
    description:
      "Ran the proof of concept through to deal closure: OneCap's 18th customer and highest order book.",
    badge: "DEAL",
    metrics: ["18th customer", "Highest order book", "POC to close"],
    gradient: "from-emerald-500 to-emerald-800",
    icon: "Handshake",
    roles: ["recruiter", "pm", "explorer"]
  },
  {
    id: "icpcsn",
    title: "Research Paper – ICPCSN",
    subtitle: "Wisperina",
    description:
      "\"Automatic Speech Recognition Using Agentic AI for Categorizing Persona Based on Speech Diarization\".",
    badge: "RESEARCH",
    metrics: ["Agentic AI", "Whisper ASR", "Speaker Diarization"],
    gradient: "from-indigo-500 to-indigo-800",
    icon: "Mic",
    roles: ["recruiter", "engineer", "explorer"]
  },
  {
    id: "drdo-recognition",
    title: "DRDO Defence AI Project Recognition",
    subtitle: "2025",
    description:
      "Ship classification system shortlisted for integration into DRDO's defence intelligence evaluation pipeline.",
    badge: "RECOGNITION",
    metrics: ["95.6% accuracy", "10+ ship classes", "60% faster inference"],
    gradient: "from-slate-500 to-slate-800",
    icon: "Target",
    roles: ["recruiter", "engineer", "explorer"]
  }
];

export const leadership = [
  {
    id: "scrum",
    title: "Scrum Master",
    org: "OneCap AI",
    year: "2026",
    description: "Led a 15-member cross-functional team through 3 releases and drove the Hyperpure (Zomato) POC to OneCap's highest order book.",
    icon: "Users"
  },
  {
    id: "ieee-treasurer",
    title: "Treasurer",
    org: "IEEE RAS, Dayananda Sagar University",
    year: "2023",
    description: "Managed chapter finances and event budgets.",
    icon: "Wallet"
  },
  {
    id: "ieee-membership",
    title: "Membership Chair",
    org: "IEEE RAS, Dayananda Sagar University",
    year: "2024",
    description: "Led member recruitment, engagement and retention.",
    icon: "UserPlus"
  },
  {
    id: "hackathon",
    title: "Hackathon Organiser & Cultural Coordinator",
    org: "Dayananda Sagar University",
    year: "",
    description: "Planned and executed a 24-hour campus hackathon and cultural events.",
    icon: "CalendarDays"
  }
];

export const certifications = [
  { id: "deep-learning", title: "Deep Learning Specialization", provider: "DeepLearning.AI (Coursera)", icon: "Award", gradient: "from-blue-500 to-indigo-700" },
  { id: "ibm-ml", title: "Machine Learning with Python Professional Certificate", provider: "IBM · 2025", icon: "Award", gradient: "from-blue-600 to-blue-900" },
  { id: "aws", title: "AWS Certified Cloud Practitioner", provider: "Amazon Web Services", icon: "Cloud", gradient: "from-orange-500 to-orange-800" },
  { id: "nptel", title: "Mathematical Foundations for Machine Learning", provider: "NPTEL, IIT Bombay · 2026", icon: "Sigma", gradient: "from-emerald-500 to-emerald-800" },
  { id: "bloomberg", title: "Bloomberg Market Concepts & Finance Fundamentals", provider: "Bloomberg · 2026", icon: "LineChart", gradient: "from-zinc-500 to-zinc-800" }
];

/* ------------------------------------------------------------------ */
/* Roles: each "Who's watching?" profile gets its own version of the   */
/* site: hero copy, stats, highlight cards and the order of rows.      */
/* ------------------------------------------------------------------ */
export const roles = [
  {
    id: "recruiter",
    name: "Recruiter",
    description: "The 60-second version: timeline, wins, resume",
    icon: "Briefcase",
    bgClass: "from-sky-500 to-blue-700",
    badge: "AI PRODUCT MANAGER • FINTECH • ANALYTICS",
    tagline: "5 internships. Netflix, Zomato, Cigna. One IIT Madras win.",
    stats: [
      { value: "5", label: "Internships" },
      { value: "15+", label: "Months experience" },
      { value: "1st / 160", label: "IIT Madras ICON 2026" },
      { value: "50K", label: "Users served" }
    ],
    primaryCta: { label: "See the timeline", target: "experience" },
    highlights: ["exp:onecap", "exp:melento", "ach:iit-madras", "exp:ushur", "exp:drdo"],
    rows: ["highlights", "experience", "education", "achievements", "projects", "skills", "leadership", "certifications"]
  },
  {
    id: "pm",
    name: "Hiring Manager",
    description: "Product thinking: PRDs, metrics, customers, delivery",
    icon: "Compass",
    bgClass: "from-red-600 to-red-800",
    badge: "PRODUCT • PAYMENTS • ENTERPRISE AI",
    tagline: "From user interviews to shipped releases and closed deals.",
    stats: [
      { value: "60%", label: "Less manual reconciliation" },
      { value: "87%", label: "Faster escalations" },
      { value: "15", label: "User interviews → PRD" },
      { value: "3", label: "Releases as Scrum Master" }
    ],
    primaryCta: { label: "See product work", target: "experience" },
    highlights: ["exp:onecap", "exp:melento", "proj:upi-journey", "ach:hyperpure", "exp:ushur"],
    rows: ["highlights", "experience", "projects", "achievements", "skills", "leadership", "education", "certifications"]
  },
  {
    id: "engineer",
    name: "Engineer",
    description: "The AI/ML builds, models and research",
    icon: "Code",
    bgClass: "from-zinc-500 to-zinc-800",
    badge: "AI / ML • RESEARCH • DATA",
    tagline: "CNNs for defence, RL for supply chains, LLMs for analytics.",
    stats: [
      { value: "95.6%", label: "DRDO ship classification" },
      { value: "92%", label: "NL-to-SQL accuracy" },
      { value: "60%", label: "Faster inference" },
      { value: "2", label: "Research papers" }
    ],
    primaryCta: { label: "See the builds", target: "projects" },
    highlights: ["exp:drdo", "ach:iit-madras", "proj:fraud-detection", "proj:sports-analytics", "ach:icpcsn"],
    rows: ["highlights", "projects", "experience", "achievements", "skills", "certifications", "education", "leadership"]
  },
  {
    id: "explorer",
    name: "Explorer",
    description: "Everything: the full story",
    icon: "Sparkles",
    bgClass: "from-amber-500 to-orange-700",
    badge: "AI PRODUCT MANAGER • FINTECH • ANALYTICS",
    tagline: "Building AI products that move real numbers.",
    stats: [
      { value: "5", label: "Internships" },
      { value: "5", label: "Projects" },
      { value: "2", label: "Research papers" },
      { value: "1st / 160", label: "IIT Madras ICON 2026" }
    ],
    primaryCta: { label: "Start exploring", target: "experience" },
    highlights: ["ach:iit-madras", "exp:onecap", "exp:drdo", "proj:upi-journey", "exp:melento"],
    rows: ["highlights", "experience", "projects", "achievements", "skills", "leadership", "education", "certifications"]
  }
];

export const rowMeta = {
  highlights: { title: "Top Picks for You", icon: "⭐", nav: "home" },
  experience: { title: "Experience", icon: "💼", nav: "experience" },
  projects: { title: "Projects", icon: "🚀", nav: "projects" },
  skills: { title: "Skills", icon: "🧰", nav: "skills" },
  achievements: { title: "Awards & Research", icon: "🏆", nav: "achievements" },
  leadership: { title: "Leadership", icon: "🤝", nav: "leadership" },
  education: { title: "Education", icon: "🎓", nav: "education" },
  certifications: { title: "Certifications", icon: "📜", nav: "certifications" }
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
export const getRole = (id) => roles.find((r) => r.id === id) || roles[roles.length - 1];

const byRole = (list, roleId) => list.filter((x) => !x.roles || x.roles.includes(roleId));

// Items for a role: relevant ones first, the rest after, so nothing is hidden.
export const forRole = (list, roleId) => {
  const relevant = byRole(list, roleId);
  return [...relevant, ...list.filter((x) => !relevant.includes(x))];
};

// Turn any item into the shape the detail pop-up shows.
export const toDetail = (kind, item) => {
  switch (kind) {
    case "experience":
      return {
        kind, id: item.id, title: item.title,
        subtitle: `${item.company} · ${item.product}`,
        meta: [item.dateRange, item.location, item.type],
        description: item.description, bullets: item.achievements,
        metrics: item.metrics, tags: item.technologies, gradient: item.gradient, icon: "Briefcase"
      };
    case "project":
      return {
        kind, id: item.id, title: item.title, subtitle: item.category,
        meta: [item.badge], description: item.description, bullets: item.highlights,
        metrics: item.metrics, tags: item.technologies, gradient: item.gradient,
        icon: item.icon, links: item.links
      };
    case "achievement":
      return {
        kind, id: item.id, title: item.title, subtitle: item.subtitle,
        meta: [item.badge], description: item.description, bullets: [],
        metrics: [], tags: item.metrics, gradient: item.gradient, icon: item.icon
      };
    default:
      return null;
  }
};

// Resolve "exp:onecap" / "proj:upi-journey" / "ach:iit-madras" to a detail object.
export const resolveRef = (ref) => {
  const [prefix, id] = ref.split(":");
  if (prefix === "exp") { const x = experiences.find((e) => e.id === id); return x && toDetail("experience", x); }
  if (prefix === "proj") { const x = projects.find((p) => p.id === id); return x && toDetail("project", x); }
  if (prefix === "ach") { const x = achievements.find((a) => a.id === id); return x && toDetail("achievement", x); }
  return null;
};

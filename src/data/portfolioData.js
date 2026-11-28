export const portfolioData = {
  personal: {
    name: "Askani Rakshitha",
    monogram: "AR",
    role: "Information Science & Engineering Pre-Final Year Student",
    college: "Acharya Institute of Technology, Bengaluru",
    cgpa: "9.3 / 10.0",
    graduationYear: "Expected July 2028",
    phone: "9632727018",
    email: "askanirakshitha@gmail.com",
    github: "https://github.com/askanirakshitha-gif",
    linkedin: "https://www.linkedin.com/in/askani-rakshitha-735137338?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    leetcode: "https://leetcode.com/u/Ca0NairOjg/",
    resumeUrl: "/Askani_Rakshitha_Resume.pdf",
    bio: "Information Science and Engineering pre-final year student at Acharya Institute of Technology, Bengaluru. Passionate about building clinical AI prototypes, computer vision diagnostics, and decentralized finance risk simulation systems.",
    typewriterRoles: [
      "Information Science & Engineering Pre-Final Year Student",
      "Prompt Engineer",
      "AI/ML Builder",
      "Full-Stack Developer"
    ],
  },

  skills: [
    {
      category: "Programming Languages",
      icon: "Code2",
      description: "Core system, object-oriented & scripting languages",
      items: [
        { id: "java", name: "Java" },
        { id: "python", name: "Python" },
        { id: "c", name: "C" },
        { id: "javascript", name: "JavaScript" },
      ],
    },
    {
      category: "Frontend Development",
      icon: "Layout",
      description: "Modern component architectures & responsive interfaces",
      items: [
        { id: "html5", name: "HTML5" },
        { id: "css3", name: "CSS3" },
        { id: "react", name: "React.js" },
        { id: "vite", name: "Vite" },
        { id: "tailwind", name: "Tailwind CSS" },
        { id: "responsive", name: "Responsive UI" },
      ],
    },
    {
      category: "Backend Development",
      icon: "Server",
      description: "Scalable server APIs & asynchronous microservices",
      items: [
        { id: "nodejs", name: "Node.js" },
        { id: "express", name: "Express.js" },
        { id: "python", name: "Python" },
        { id: "fastapi", name: "FastAPI" },
        { id: "restapi", name: "REST APIs" },
      ],
    },
    {
      category: "Database Management",
      icon: "Database",
      description: "Relational, document & cloud-hosted data stores",
      items: [
        { id: "postgresql", name: "PostgreSQL" },
        { id: "mongodb", name: "MongoDB" },
        { id: "supabase", name: "Supabase" },
        { id: "sql", name: "SQL" },
      ],
    },
    {
      category: "AI & Machine Learning",
      icon: "Brain",
      description: "Predictive modeling, explainable AI & vision pipelines",
      items: [
        { id: "sklearn", name: "Scikit-learn" },
        { id: "xgboost", name: "XGBoost" },
        { id: "shap", name: "SHAP" },
        { id: "ocr", name: "OCR" },
        { id: "numpy", name: "NumPy" },
      ],
    },
    {
      category: "Tools & Integrations",
      icon: "Wrench",
      description: "Version control, collaboration & IDE environments",
      items: [
        { id: "git", name: "Git" },
        { id: "github", name: "GitHub" },
        { id: "vscode", name: "VS Code" },
      ],
    },
  ],

  marqueeSkills: [
    "Java",
    "Python",
    "C",
    "JavaScript",
    "HTML5",
    "CSS3",
    "React.js",
    "Vite",
    "Tailwind CSS",
    "Responsive UI",
    "Node.js",
    "Express.js",
    "FastAPI",
    "REST APIs",
    "PostgreSQL",
    "MongoDB",
    "Supabase",
    "SQL",
    "Scikit-learn",
    "XGBoost",
    "SHAP",
    "OCR",
    "NumPy",
    "Git",
    "GitHub",
    "VS Code",
  ],

  projects: [
    {
      id: "cure-blend",
      title: "Cure Blend",
      subtitle: "Explainable Healthcare Decision-Support System",
      description:
        "AI-driven healthcare decision-support platform built with FastAPI, Scikit-learn/XGBoost, SHAP explainable AI, and React 19. Predicts across 24 medical conditions with calibrated probability distributions, emergency red-flag interceptors, dynamic severity scoring, and dual pharmaceutical/lifestyle guidance.",
      tags: ["FastAPI", "XGBoost", "SHAP (XAI)", "React 19", "MongoDB"],
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      badgeColor: "text-emerald-400 border-emerald-500/30",
      github: "https://github.com/indiashubham01-hash/Cure-Blend",
      demo: "https://frontend-rho-sandy-49.vercel.app",
      highlights: [
        "XGBoost & TF-IDF multi-disease prediction across 24 conditions",
        "SHAP TreeExplainer attribution & emergency red-flag safety engine",
        "React 19 + Tailwind CSS frontend with MongoDB Atlas persistence",
      ],
    },
    {
      id: "medikiosk",
      title: "Medikiosk",
      subtitle: "Patient Case-Taking & Clinical Triage Kiosk",
      description:
        "Patient case-taking and clinical intake kiosk system designed for multilingual hospital OPDs, enabling structured conversational history collection, symptom documentation, emergency triage prioritization, and streamlined clinical workflows.",
      tags: ["Clinical AI", "Patient Intake", "Triage", "Multilingual", "ABDM"],
      gradient: "from-teal-500/20 via-cyan-500/10 to-transparent",
      badgeColor: "text-teal-400 border-teal-500/30",
      github: "https://github.com/askanirakshitha-gif/Medikiosk",
      demo: "https://github.com/askanirakshitha-gif/Medikiosk",
      highlights: [
        "Structured patient case-taking & conversational symptom intake",
        "Emergency red-flag clinical triage & priority queuing",
        "Multilingual hospital OPD workflow & ABDM-ready records",
      ],
    },
    {
      id: "farm-guard-ai",
      title: "Farm Guard AI",
      subtitle: "Deep Learning Crop Disease & Grad-CAM XAI",
      description:
        "Agricultural computer vision SaaS (KrishiVision / FarmAI) engineered with MobileNetV3-Large (93.6% validation accuracy across 23 crop disease classes), FastAPI, and React 19. Features a 3-tier chlorophyll leaf gatekeeper, Grad-CAM JET thermal saliency maps, and agronomic treatment dossiers.",
      tags: ["Keras 3", "MobileNetV3", "Grad-CAM", "FastAPI", "OpenCV"],
      gradient: "from-green-500/20 via-emerald-500/10 to-transparent",
      badgeColor: "text-green-400 border-green-500/30",
      github: "https://github.com/askanirakshitha-gif/farmai",
      demo: "/farmai",
      highlights: [
        "93.6% accuracy across 23 Tomato, Potato, Corn, Apple & Pepper classes",
        "3-tier chlorophyll validation & uncertainty gating (<35ms CPU)",
        "Real-time Grad-CAM thermal lesion heatmaps & treatment dossiers",
      ],
    },
    {
      id: "mind-mesh-nexus",
      title: "Mind Mesh Nexus AI",
      subtitle: "Agentic Voice AI Teaching Co-Pilot",
      description:
        "Autonomous voice-first AI teaching co-pilot built for HackeRing 2.0 (Team The Big O), powered by Digital India Bhashini Indic Voice AI (English, Hindi, Kannada), 512K-context curriculum grounding, trust-scored source conflict resolution, and GNN learner-gap prediction.",
      tags: ["TypeScript", "React", "Three.js", "Voice AI", "GNN"],
      gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
      badgeColor: "text-violet-400 border-violet-500/30",
      github: "https://github.com/askanirakshitha-gif/HackRing",
      demo: "https://hack-ring.vercel.app",
      highlights: [
        "Bhashini Indic ASR/TTS voice interface in English, Hindi & Kannada",
        "Whole-curriculum pgvector grounding & source conflict trust scoring",
        "GNN/DKT predictive learner-gap risk detection & 3-tier lesson plans",
      ],
    },
    {
      id: "career-roadmap",
      title: "Fullstack Career Roadmap",
      subtitle: "AI Career Roadmap Generator",
      description:
        "Full-stack AI career roadmap generator pairing a FastAPI + SQLAlchemy backend (PostgreSQL / SQLite & Anthropic AI integration) with an interactive Streamlit and Plotly analytics frontend for structured milestone planning and timeline tracking.",
      tags: ["Python", "FastAPI", "PostgreSQL", "Streamlit", "Plotly"],
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      badgeColor: "text-amber-400 border-amber-500/30",
      github: "https://github.com/askanirakshitha-gif/career-roadmap",
      demo: "https://github.com/askanirakshitha-gif/career-roadmap",
      highlights: [
        "FastAPI + SQLAlchemy REST backend with PostgreSQL & SQLite support",
        "Anthropic-powered personalized career roadmap & milestone generation",
        "Interactive Streamlit UI with Plotly progress & timeline visualizations",
      ],
    },
    {
      id: "quiz-website",
      title: "Quiz Website",
      subtitle: "National-Level Cybersecurity & IT Quiz Platform",
      description:
        "National-level proctored technical & cybersecurity examination portal built for Tech Habba 2.0 with React 19, Express.js, PostgreSQL, and Supabase. Features 30-minute persistent timers, fullscreen & tab-switch anti-cheating telemetry, DevTools blocking, and a rank-wise leaderboard.",
      tags: ["React 19", "Express.js", "Supabase", "PostgreSQL", "Security"],
      gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
      badgeColor: "text-cyan-400 border-cyan-500/30",
      github: "https://github.com/askanirakshitha-gif/Quiz_Round1",
      demo: "https://backend-blond-ten-67.vercel.app",
      highlights: [
        "Anti-cheat enforcement: fullscreen lock, tab-switch & DevTools blocking",
        "Real-time question status palette, timer sync & submission hash",
        "Protected admin portal with score & completion-time leaderboard",
      ],
    },
  ],

  timeline: [
    {
      type: "leadership",
      title: "IT Quiz Lead & Core Organizer – Tech Habba 2.0",
      organization: "Tech Habba 2.0 | Acharya Institute of Technology",
      period: "National Fest",
      description:
        "Led IT quiz activities and contributed to the core organizing team of Tech Habba 2.0, coordinating 10+ technical and non-technical events at a national-level fest with 2,000+ participants. Collaborated with organizing teams and volunteers to support event planning and execution.",
      badges: ["IT Quiz Lead", "Core Organizing Team", "10+ Events", "2,000+ Participants"],
    },
    {
      type: "volunteer",
      title: "Volunteer – Acharya Habba & VTU Fest",
      organization: "Acharya Habba | VTU Fest | Bengaluru, Karnataka",
      period: "50K+ Students",
      description:
        "Volunteered at Acharya Habba, one of Bengaluru's major college fests, and contributed to organizing activities in collaboration with the VTU fest, associated with participation from approximately 50,000 students across Karnataka.",
      badges: ["Event Volunteering", "VTU Fest Collaboration", "50K+ Participants", "Team Coordination"],
    },
    {
      type: "hackathons",
      title: "Hackathons & Buildathons Participant",
      organization: "National-Level Hackathons",
      period: "2024–2026",
      description:
        "Actively participated in national-level hackathons, collaborating with teams to explore innovative ideas, develop solutions, and gain hands-on experience in problem-solving, rapid prototyping, and technology-driven development.",
      badges: ["Vyuvatech 2.0", "Code Red 3.0", "Hackerring – RVITM", "Celestia National-Level Hackathon"],
    },
    {
      type: "credentials",
      title: "Certifications & Professional Development",
      organization: "NPTEL (IIT Kharagpur) • Oracle University • Deloitte",
      period: "Verified Credentials",
      achievementHighlight: "Gold Medal Achievement – NPTEL Programming in Java (91 Percentile)",
      description:
        "Earned top-percentile national certification and industry job simulations across object-oriented programming, generative AI, and technology consulting workflows.",
      certifications: [
        {
          title: "Programming in Java – NPTEL",
          issuer: "NPTEL | IIT Kharagpur",
          achievement: "Gold Medal • 91 Percentile",
          description:
            "Successfully completed the Programming in Java certification offered by NPTEL, IIT Kharagpur, strengthening programming fundamentals and object-oriented programming concepts. Awarded Gold Medal with 91 percentile.",
          tags: ["NPTEL Certified", "IIT Kharagpur", "Java Programming", "Gold Medal (91 Percentile)"],
        },
        {
          title: "Oracle Certified Professional Course in Generative AI",
          issuer: "Oracle University",
          description:
            "Completed professional learning in Generative AI, gaining exposure to AI concepts and emerging generative AI technologies.",
          tags: ["Oracle University", "Generative AI", "Professional Certification"],
        },
        {
          title: "Deloitte Australia – Technology Job Simulation",
          issuer: "Deloitte | Forage",
          description:
            "Completed a hands-on job simulation designed around real-world technology consulting tasks, gaining practical exposure to professional problem-solving and technology-based workflows.",
          tags: ["Deloitte Australia", "Forage", "Hands-on Job Simulation"],
        },
      ],
      badges: ["NPTEL Gold Medal (91 Percentile)", "Oracle Generative AI", "Deloitte Tech Simulation"],
    },
  ],
};

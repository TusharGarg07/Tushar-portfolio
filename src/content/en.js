export default {
  hero: {
    greeting: "Hi, I'm",
    name: "Tushar Garg",
    label: "Software engineer",
    headline: "Software Engineer",
    subline: "Building production-grade software systems, scalable backend services, and AI-powered applications deployed across manufacturing, environmental analytics, finance, and bioinformatics.",
    availability: "Currently open to Software Engineering, Backend, Full Stack, and Japan-based opportunities.",
    stats: ["4 Production Projects", "3 Live Deployments", "JLPT N3", "AWS & Docker"],
    roles: ["Backend Developer", "Full Stack Developer", "Cloud Engineer", "AI Applications Engineer"],
    description: "Built solutions across finance, manufacturing, environmental analytics, and bioinformatics.",
    buttons: {
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
      contactMe: "Contact Me"
    },
    quickCards: [
      { label: "About me", title: "About Me", text: "Software Engineer building production-grade backend, full-stack, cloud, and AI-powered systems across finance, research data processing, manufacturing, environmental analytics, and bioinformatics.", linkText: "Learn More →", linkHref: "#about" },
      { label: "My work", title: "Key Projects", text: "FinKizuna ERP, DataFlowX, VERITAS, ZenKensa, and HIV Drug Resistance. These are software systems built around real engineering problems, security, automation, and measurable outcomes.", linkText: "Browse Projects →", linkHref: "#projects" }
    ],
    socialLinks: [
      { platform: "LinkedIn", href: "https://www.linkedin.com/in/tushargarg25" },
      { platform: "GitHub", href: "https://github.com/TusharGarg07" },
      { platform: "Email", href: "mailto:tushargarg2425@gmail.com" }
    ],
    technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "AWS", "Docker"],
    cards: {
      focus: { title: "Focus", text: "Production-minded software engineering, backend systems, AI applications, and analytics workflows." },
      domains: { title: "Domains", text: "Finance, manufacturing, environmental analytics, bioinformatics, and full-stack systems." }
    },
    systemStatus: {
      title: "System Status",
      deployed: "Software Systems Deployed",
      activeProjects: "Active Projects: 4",
      focus: "Focus: Production-Grade Engineering"
    }
  },
  about: {
    heading: "About Me",
    subtitle: "Software Engineer focused on backend systems, cloud-native applications, and AI-powered products.",
    paragraphs: [
      "Software Engineer focused on backend systems, cloud-native applications, and AI-powered products.",
      "Built solutions across finance, manufacturing, environmental analytics, and bioinformatics.",
      "Experienced across the full development lifecycle, from system design and backend architecture to deployment and optimization."
    ],
    education: {
      title: "Education",
      items: [
        { degree: "B.Tech in Biotechnology", institution: "Amity University, Noida", duration: "2022–2026", score: "CGPA: 8.6" },
        { degree: "CBSE XII", institution: "DL DAV Model School", score: "89.7%" }
      ]
    }
  },
  projects: [
    {
      id: "dataflowx",
      title: "DataFlowX Research Data Processing Platform",
      description: "Built a modular research data processing platform with secure JWT authentication, ownership-based authorization, dataset management, persistent asynchronous job processing, dashboard APIs, and a React and TypeScript frontend.",
      impact: "Implemented production-minded backend architecture with persistent job lifecycle tracking, validation, testing, and CI/CD hardening.",
      technologies: ["React", "TypeScript", "Java 21", "Spring Boot", "PostgreSQL", "JWT", "Docker"],
      githubUrl: "https://github.com/TusharGarg07/DataFlowX",
      liveUrl: "https://data-flow-x-gamma.vercel.app"
    },
    {
      id: "finkizuna",
      title: "FinKizuna ERP",
      description: "Built and deployed a multi-tenant ERP SaaS platform featuring workflow automation, fraud detection, role-based access control, and cloud deployment. Implemented a bilingual English and Japanese interface for international and Japanese business users.",
      impact: "94% fraud detection accuracy using explainable AI.",
      technologies: ["FastAPI", "PostgreSQL", "AWS", "Docker", "CI/CD", "React", "TypeScript"],
      githubUrl: "https://github.com/TusharGarg07/FinKizuna-ERP",
      liveUrl: "https://fin-kizuna-erp-i5o9.vercel.app/"
    },
    {
      id: "veritas",
      title: "VERITAS Environmental Intelligence Platform",
      description: "Built and deployed VERITAS, an environmental risk intelligence platform analyzing 11,000+ environmental records for real-time indoor air quality monitoring, risk assessment, and automated reporting.",
      impact: "Analyzed 11,000+ environmental records and generated automated risk reports.",
      technologies: ["Python", "FastAPI", "XGBoost", "SHAP", "Pandas", "Docker"],
      githubUrl: "https://github.com/TusharGarg07/VERITAS-AI-System",
      liveUrl: "https://veritas-ai-system.onrender.com/"
    },
    {
      id: "zenkensa",
      title: "ZenKensa Manufacturing Inspection System",
      description: "Built and deployed a computer vision solution for automated manufacturing quality inspection.",
      impact: "Reduced manual inspection dependency through AI-assisted defect detection.",
      technologies: ["TensorFlow Lite", "Python", "Computer Vision", "FastAPI"],
      githubUrl: "https://github.com/TusharGarg07/ZenKensa-AI--AI-Surface-Inspection-System-",
      liveUrl: "https://zenkensa-ai.onrender.com"
    },
    {
      id: "hiv-drug-resistance",
      title: "Explainable HIV Drug Resistance Prediction",
      description: "Built and deployed an explainable machine learning platform for HIV drug resistance prediction with transparent model interpretation.",
      impact: "Improved interpretability of genomic prediction models using SHAP.",
      technologies: ["Python", "Machine Learning", "Bioinformatics", "SHAP"],
      githubUrl: "https://github.com/TusharGarg07/Explainable-HIV-Drug-Resistance-System",
      liveUrl: "https://explainable-hiv-drug-resistance-system.onrender.com"
    }
  ],
  projectButtons: { liveDemo: "Live Demo →", github: "GitHub" },
  experience: {
    heading: "Experience",
    subtitle: "Professional experience building software systems, backend services, and data-driven applications across manufacturing, environmental analytics, and industrial domains.",
    items: [
      {
        id: "zenkensa",
        role: "Software & Manufacturing Systems Intern",
        company: "ZenKensa Manufacturing Inspection System",
        duration: "Dec 2025 – May 2026",
        points: [
          "Developed and supported software components for AI-assisted manufacturing inspection systems.",
          "Implemented computer vision pipelines and optimized inference workflows for manufacturing inspection tasks.",
          "Contributed to workflow automation and decision-support system design."
        ]
      },
      {
        id: "anant-raj",
        role: "Software Engineering Intern",
        company: "Anant Raj Cloud Pvt. Ltd.",
        duration: "May 2024 – June 2025",
        points: [
          "Built VERITAS, an environmental risk intelligence platform analyzing 11,000+ environmental records for real-time indoor air quality monitoring and risk assessment.",
          "Designed data processing pipelines using Pandas and NumPy for multi-parameter sensor data.",
          "Implemented risk scoring algorithms, visualization, and automated reporting workflows.",
          "Developed backend services and dashboards for environmental health decision support."
        ]
      }
    ]
  },
  whatIBuild: {
    "heading": "How I Build",
    "subtitle": "Four situations that show how I make engineering decisions.",
    "items": [
      {
        "id": "submissions",
        "label": "Repeat submissions",
        "question": "Someone clicks Save twice. Do we create two records?",
        "decision": "Treat both clicks as one request. The server returns the original result instead of creating a duplicate."
      },
      {
        "id": "latency",
        "label": "Slow connections",
        "question": "The city is still loading. Can visitors see my work?",
        "decision": "Show the headline and project links first. Load the interactive map separately so it never blocks navigation."
      },
      {
        "id": "job-failures",
        "label": "Failed jobs",
        "question": "A job fails halfway. Retry or stop?",
        "decision": "Retry only when it is safe to repeat the work. Otherwise, show the failure and what needs attention."
      },
      {
        "id": "uncertainty",
        "label": "Uncertain results",
        "question": "The model is unsure. Should the UI still show one answer?",
        "decision": "Show the uncertainty and what led to the result. Let a person make the final call."
      }
    ]
  },
  skills: [
    { id: "software-engineering", category: "Software Engineering", items: ["Python", "Java 21", "TypeScript", "Git", "GitHub", "System Design", "JUnit", "Mockito"] },
    { id: "backend-development", category: "Backend Development", items: ["FastAPI", "Spring Boot", "Spring Security", "REST APIs", "PostgreSQL", "MySQL", "API Design", "JWT Authentication"] },
    { id: "frontend-development", category: "Frontend Development", items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3"] },
    { id: "cloud-devops", category: "Cloud & DevOps", items: ["AWS", "Docker", "CI/CD", "GitHub Actions", "Nginx", "Containerization"] },
    { id: "data-engineering", category: "Data Engineering & Analytics", items: ["Pandas", "NumPy", "Data Pipelines", "Data Analysis", "Statistical Analysis"] },
    { id: "ai-ml", category: "AI & Machine Learning", items: ["XGBoost", "SHAP", "Computer Vision", "TensorFlow", "Scikit-Learn"] },
    { id: "bioinformatics", category: "Bioinformatics", items: ["Biopython", "BLAST", "Computational Genomics", "Genomic Data Analysis"] }
  ],
  certifications: [
    { id: "jlpt-n3", title: "JLPT N3", issuer: "Japanese-Language Proficiency Test", year: "2026" },
    { id: "jlpt-n5", title: "JLPT N5", issuer: "Japanese Language Proficiency Test", year: "2025" },
    { id: "python-data-science", title: "Python for Data Science", issuer: "NPTEL", year: "2025" },
    { id: "microsoft-tech", title: "Microsoft Technical Certification", issuer: "Microsoft", year: "2024" },
    { id: "data-analysis-excel-udemy", title: "Data Analysis & Excel", issuer: "Udemy", year: "2024" },
    { id: "ai-ml-core", title: "AI and Machine Learning Core", issuer: "Certification Program", year: "2024" },
    { id: "full-stack-web", title: "Full Stack Web Development", issuer: "Certification Program", year: "2024" }
  ],
  languages: [
    { name: "English", level: "Professional Proficiency" },
    { name: "Hindi", level: "Native" },
    { name: "Japanese", level: "Intermediate Professional Working Proficiency (JLPT N3, preparing for N2)" },
    { name: "Russian", level: "Beginner (A1)" }
  ],
  skillsSubtitle: "Technical expertise across software engineering, backend development, cloud technologies, data analytics, and AI-powered applications.",
  contact: {
    heading: "Contact",
    message: "Feel free to reach out for collaboration opportunities.",
    closing: "Open to Software Engineering, Backend Development, Full Stack Development, Cloud Engineering, AI Applications, Freelance Projects, and International Opportunities."
  }
}

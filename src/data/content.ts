// The single content file for the whole site. Edit text here, not in components.
// To add a project, copy an object in `projects` below. See "Editing content" in README.md.
// Relative type-only import on purpose: scripts/validate-content.ts loads this file with plain Node.
import type { SiteContent } from "../types/content.ts";

const GITHUB = "https://github.com/Arifkhan171";

export const content = {
  // ---------------------------------------------------------------- site
  site: {
    title: "Arif Khan | Agentic AI Engineer",
    description:
      "Portfolio of Arif Khan, an Agentic AI Engineer building multi-agent LLM systems, RAG pipelines and medical deep learning.",
    url: "https://arif-khan-portfolio.vercel.app", // placeholder, confirmed in Spec 10
    language: "en",
  },

  // ------------------------------------------------------------- profile
  profile: {
    name: "Arif Khan",
    title: "Agentic AI Engineer",
    tagline: "I build multi-agent LLM systems (RAG) and deep-learning models for brain MRI.",
    summary:
      "AI Engineer at the University of Loralai, where I built a multi-agent chatbot for 10 university departments that answers in English, Urdu and Roman Urdu. Building AI systems since 2023, with a BS in Computer Science (CGPA 3.73).",
    about: [
      "I build AI systems for real users. At the University of Loralai I designed and built a multi-agent chatbot that answers student and staff questions in English, Urdu and Roman Urdu, and an admin dashboard that measures every answer.",
      "I started with classic machine learning in 2023, moved to deep learning, and led a team of three on NeuroAI, a brain-MRI tumor segmentation system.",
      "Next, I want to join a team that builds LLM agents or applied ML in production, where evaluation and reliability matter as much as the demo.",
    ],
    photo: { src: "/images/about/arif-khan.webp", alt: "Arif Khan", width: 480, height: 480 },
    location: "Loralai, Balochistan, Pakistan",
    timezone: "UTC+5",
    availability: "Open to remote AI roles",
    contactHeading: "Looking for an AI engineer? Let's talk.",
    contactMessage:
      "I'm looking for AI engineering roles where I can build LLM agents, RAG systems and production ML. Email is the fastest way to reach me.",
    buildingSince: 2023,
    email: "arifeng171@gmail.com",
    links: {
      github: GITHUB,
      linkedin: "https://www.linkedin.com/in/arif-khan-ai-engineer",
      cv: { href: "/cv/Arif-Khan-CV.pdf", fileName: "Arif-Khan-CV.pdf" },
    },
    stats: [
      {
        value: "7,021",
        label: "text chunks indexed for retrieval",
        projectId: "uoli-ai-assistant",
      },
      { value: "3", label: "languages: English, Urdu, Roman Urdu", projectId: "uoli-ai-assistant" },
      { value: ">89%", label: "tumor segmentation overlap (Dice score)", projectId: "neuroai" },
      {
        value: "18",
        label: "admin dashboard pages (latency, cost, reliability)",
        projectId: "uoli-ai-assistant",
      },
    ],
    // Tabs of the hero "How it works" card (featured projects with an architecture), in order.
    heroProjects: ["uoli-ai-assistant", "neuroai"],
  },

  // ---------------------------------------------------------- navigation
  // Navbar links, in order. Each id must match a section id on the page.
  navigation: [
    { id: "projects", label: "Projects" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],

  // ------------------------------------------------------------ projects
  projects: [
    // ---- featured ----
    {
      id: "uoli-ai-assistant",
      title: "UOLI AI Assistant",
      shortTitle: "UOLI",
      subtitle: "Multi-agent university chatbot with an admin dashboard",
      tier: "featured",
      order: 1,
      summary:
        "A multi-agent LLM chatbot that answers admissions, fees, department and campus questions for the University of Loralai in English, Urdu and Roman Urdu, grounded in the university's own pages, with an admin dashboard for the team that runs it.",
      problem:
        "Students and staff had to search hundreds of pages and contact several offices to find answers about admissions, schedules, fees and policies.",
      role: "AI Engineer (architect and lead developer)",
      period: { start: "2025-02", end: "present" },
      metrics: [
        { value: "7,021", label: "text chunks indexed" },
        { value: "3", label: "languages" },
        { value: "18", label: "admin dashboard pages" },
      ],
      highlights: [
        "Router agent sends each question to a specialized helper (admissions, fees, faculty, campus and more)",
        "Understands English, Urdu and Roman Urdu, with a translation step before search",
        "Graph RAG with BM25 + vector hybrid search and Cross-Encoder re-ranking on ChromaDB, with Valkey caching",
        "A safety check before the answer and a support check after it, so answers stay grounded in university pages and cite their sources",
        "Own tracing instead of LangSmith: every step is timed and logged, and an 18-page admin dashboard shows latency (p50/p95/p99), cost, reliability, student votes and usage",
      ],
      architecture: [
        "Cache and safety check",
        "Router picks a specialized helper",
        "Translate (Urdu, Roman Urdu)",
        "Hybrid search (BM25 + vector)",
        "Cross-Encoder re-ranking",
        "Writer streams the answer",
        "Support check, then send",
      ],
      tech: [
        "LangChain",
        "LangGraph",
        "OpenAI",
        "FastAPI",
        "ChromaDB",
        "Valkey",
        "Graph RAG",
        "BM25",
        "Cross-Encoder",
        "RAGAS",
        "DeepEval",
        "Docker",
      ],
      images: [
        {
          src: "/images/projects/uoli-ai-assistant/01-chat-answer.webp",
          width: 1600,
          height: 686,
          alt: "UOLI Assistant answering an admission question with a link",
          caption: "Answers with links and program details in a university-branded chat",
        },
        {
          src: "/images/projects/uoli-ai-assistant/02-chat-welcome.webp",
          width: 1600,
          height: 697,
          alt: "UOLI Assistant start screen with suggested questions",
          caption:
            "Start screen with suggested questions on fees, admission, departments and campus",
        },
        {
          src: "/images/projects/uoli-ai-assistant/03-admin-overview.webp",
          width: 1600,
          height: 699,
          alt: "Admin dashboard overview with health cards",
          caption: "Admin overview: bot, cache, OpenAI and knowledge index health at a glance",
        },
        {
          src: "/images/projects/uoli-ai-assistant/04-admin-latency.webp",
          width: 1600,
          height: 706,
          alt: "Latency charts per step and language",
          caption: "Latency for each step and language, with p50, p95, p99 and limits",
        },
        {
          src: "/images/projects/uoli-ai-assistant/05-admin-time-per-step.webp",
          width: 1600,
          height: 698,
          alt: "Bar chart of time spent per answer step",
          caption: "Where the time goes in each answer, per language",
        },
        {
          src: "/images/projects/uoli-ai-assistant/06-admin-answer-road.webp",
          width: 1600,
          height: 706,
          alt: "Reliability page with the answer steps",
          caption: "Reliability: every answer step checked, from cache to send",
        },
        {
          src: "/images/projects/uoli-ai-assistant/07-admin-usage.webp",
          width: 1600,
          height: 703,
          alt: "Usage heatmap by hour and day",
          caption: "Usage by hour of the week (Pakistan time)",
        },
        {
          src: "/images/projects/uoli-ai-assistant/08-admin-votes.webp",
          width: 1600,
          height: 714,
          alt: "Student votes on answers",
          caption: "Student votes on answers, with confidence ranges",
        },
      ],
      coverIndex: 0,
      video: { youtubeId: "YpSCygFuMA8", title: "UOLI AI Assistant demo" },
      repo: {
        visibility: "private",
        note: "Private university project. Code walkthrough available on request.",
      },
    },
    {
      id: "neuroai",
      title: "NeuroAI",
      subtitle: "Brain tumor segmentation and analysis system",
      tier: "featured",
      order: 2,
      summary:
        "A clinical AI pipeline that segments brain tumors from MRI scans with a 3-model deep learning ensemble and produces grade predictions, radiomics and PDF reports automatically.",
      problem:
        "Manual tumor segmentation in brain MRI is slow and varies between experts, and turning scans into a clinical report takes many manual steps.",
      role: "Team Lead (team of 3)",
      period: { start: "2025-01", end: "2026-07" },
      metrics: [
        { value: ">89%", label: "Whole Tumor Dice" },
        { value: ">85%", label: "Tumor Core Dice" },
        { value: ">77%", label: "Enhancing Tumor Dice" },
        { value: "369", label: "BraTS 2020 training cases" },
        { value: "30", label: "radiomics features per scan" },
      ],
      highlights: [
        "Ensemble of DynUNet, SwinUNETR and SegResNet trained on BraTS 2020",
        "Interactive 3D MRI viewer with multi-year scan history comparison",
        "XGBoost grade classifier with SHAP explainability",
        "Automated PDF clinical reports",
        "Deployed with Docker for end-to-end inference without manual steps",
      ],
      architecture: [
        "MRI upload",
        "Preprocessing",
        "3-model ensemble segmentation",
        "Radiomics extraction (30 features)",
        "XGBoost grade prediction + SHAP",
        "3D viewer and PDF report",
      ],
      tech: ["PyTorch", "TensorFlow", "MONAI", "XGBoost", "SHAP", "FastAPI", "Streamlit", "Docker"],
      images: [
        {
          src: "/images/projects/neuroai/01-mri-viewer.webp",
          width: 1600,
          height: 704,
          alt: "Three-plane MRI viewer with tumor overlay",
          caption: "Axial, coronal and sagittal views with color-coded tumor regions",
        },
        {
          src: "/images/projects/neuroai/02-patient-registration.webp",
          width: 1600,
          height: 738,
          alt: "Patient registration and MRI upload form",
          caption: "Patient details flow automatically into reports and records",
        },
        {
          src: "/images/projects/neuroai/03-mri-upload.webp",
          width: 1600,
          height: 745,
          alt: "MRI upload portal",
          caption: "MRI upload step of the pipeline",
        },
        {
          src: "/images/projects/neuroai/04-habitat-map.webp",
          width: 1600,
          height: 754,
          alt: "Tumor habitat map overlay on an MRI slice",
          caption: "K-means tumor habitat clustering shown on the MRI",
        },
        {
          src: "/images/projects/neuroai/05-habitat-stats.webp",
          width: 1600,
          height: 736,
          alt: "Tumor habitat statistics",
          caption: "Statistics for each tumor habitat zone",
        },
        {
          src: "/images/projects/neuroai/06-grade-prediction.webp",
          width: 1600,
          height: 738,
          alt: "High-grade vs low-grade tumor prediction",
          caption: "XGBoost grade prediction with SHAP explanation",
        },
        {
          src: "/images/projects/neuroai/07-compare-visits.webp",
          width: 1600,
          height: 726,
          alt: "Comparison of scans across patient visits",
          caption: "Longitudinal tumor tracking across visits",
        },
      ],
      video: { youtubeId: "zeKYup9Rga8", title: "NeuroAI demo" },
      repo: { visibility: "public", url: `${GITHUB}/brain-tumor-segmentation` },
    },
    {
      id: "acadtrack",
      title: "AcadTrack",
      subtitle: "Agentic GPA calculation system",
      tier: "featured",
      order: 3,
      summary:
        "An autonomous LangGraph workflow that calculates GPA, parses transcripts and analyzes academic performance, with 100% compliance with HEC Pakistan grading rules.",
      problem:
        "GPA calculation and transcript preparation were manual, slow and error-prone for university coordinators and examination staff.",
      role: "Tech Lead (team of 3)",
      period: { start: "2025-09", end: "2026-01" },
      metrics: [
        { value: "100%", label: "HEC formula compliance" },
        { value: "3", label: "user roles with access control" },
      ],
      highlights: [
        "Autonomous LangGraph pipeline for GPA calculation, transcript parsing and performance analysis",
        "Calculation logic validated against official HEC Pakistan grading rubrics",
        "Role-based access (Student, Coordinator, Controller of Examinations)",
        "QR-verified PDF transcripts with full audit logging",
      ],
      architecture: [
        "Mark sheets in",
        "Validation agent",
        "GPA/CGPA calculation (HEC formula)",
        "Coordinator review",
        "Transcript generation with QR verification",
        "Role-based dashboards",
      ],
      tech: [
        "Python",
        "LangChain",
        "LangGraph",
        "FastAPI",
        "Next.js",
        "SQLAlchemy",
        "PostgreSQL",
        "Streamlit",
      ],
      images: [
        {
          src: "/images/projects/acadtrack/01-coordinator-dashboard.webp",
          width: 1600,
          height: 646,
          alt: "Coordinator dashboard for uploading mark sheets",
          caption: "Coordinators upload and approve semester mark sheets before GPA calculation",
        },
        {
          src: "/images/projects/acadtrack/02-student-grades.webp",
          width: 1600,
          height: 662,
          alt: "Student grades view with CGPA",
          caption: "Students see CGPA, semester breakdown and letter grades",
        },
        {
          src: "/images/projects/acadtrack/03-transcripts.webp",
          width: 1600,
          height: 664,
          alt: "Transcript management panel",
          caption: "Controller of Examinations generates and verifies official transcripts",
        },
        {
          src: "/images/projects/acadtrack/04-login.webp",
          width: 1600,
          height: 610,
          alt: "Role-based login screen",
          caption: "Each role sees a different dashboard and permissions",
        },
      ],
      video: { youtubeId: "Z2Cbma3yKYY", title: "AcadTrack demo" },
      repo: { visibility: "public", url: `${GITHUB}/ai-gpa-automation-agent` },
    },

    // ---- other (smaller complete projects) ----
    {
      id: "student-performance-predictor",
      title: "Student Performance Predictor",
      subtitle: "Predicting student results with explainable ML",
      tier: "other",
      order: 1,
      summary:
        "Regression system predicting student results, with a Streamlit dashboard that flags at-risk students and explains predictions with SHAP.",
      problem: "Teachers need to spot at-risk students early, before final results.",
      role: "Solo project",
      period: { start: "2024-01", end: "2024-10" },
      metrics: [{ value: "98%", label: "R²", method: "20% held-out test set" }],
      highlights: [],
      tech: ["Python", "Scikit-learn", "XGBoost", "SHAP", "Streamlit"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/student-performance-predictor` },
    },
    {
      id: "laptop-price-predictor",
      title: "Laptop Price Predictor",
      subtitle: "Laptop price estimation from hardware specs",
      tier: "other",
      order: 2,
      summary:
        "Benchmarked 5 regression models on 8 engineered features; real-time price estimates in under 500 ms across 20+ brands.",
      problem: "Laptop prices are hard to compare across brands and specifications.",
      role: "Solo project",
      period: { start: "2023-07", end: "2023-12" },
      metrics: [{ value: "0.88", label: "R² (Random Forest)" }],
      highlights: [],
      tech: ["Python", "Scikit-learn", "Random Forest", "Streamlit"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/laptop-price-predictor` },
    },
    {
      id: "sms-spam-classifier",
      title: "SMS Spam Classifier",
      subtitle: "NLP spam detection for SMS messages",
      tier: "other",
      order: 3,
      summary:
        "NLP pipeline (tokenizing, stemming, TF-IDF) compared 11 classifiers; Naive Bayes chosen for zero false positives.",
      problem: "Spam messages waste time, and blocking a real message by mistake is costly.",
      role: "Solo project",
      metrics: [
        { value: "100%", label: "precision", method: "20% held-out test set" },
        { value: "97%", label: "accuracy" },
      ],
      highlights: [],
      tech: ["Python", "NLTK", "Scikit-learn", "Naive Bayes", "Streamlit"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/sms-spam-classifier` },
    },
    {
      id: "car-price-predictor",
      title: "Car Price Predictor",
      subtitle: "Used-car resale price prediction",
      tier: "other",
      order: 4,
      summary:
        "Predicts used-car resale prices from brand, year, mileage and fuel type with a Streamlit app.",
      problem: "Sellers and buyers of used cars lack a quick, fair price estimate.",
      role: "Solo project",
      metrics: [{ value: "0.83", label: "R²" }],
      highlights: [],
      tech: ["Python", "Scikit-learn", "Linear Regression", "Streamlit"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/car-price-predictor` },
    },

    // ---- learning (practice repositories) ----
    {
      id: "pytorch-fundamentals",
      title: "PyTorch Fundamentals",
      subtitle: "Learning repository",
      tier: "learning",
      order: 1,
      summary:
        "A hands-on repository for mastering the core concepts and building blocks of PyTorch. A practical guide for beginners and intermediate practitioners moving from machine learning theory to production-ready deep learning code.",
      metrics: [],
      highlights: [],
      tech: ["Python", "PyTorch"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/pytorch-fundamentals` },
    },
    {
      id: "ml-algorithms",
      title: "ML Algorithms",
      subtitle: "Learning repository",
      tier: "learning",
      order: 2,
      summary:
        "Complete ML algorithms: regression, classification, ensemble methods and clustering with real datasets.",
      metrics: [],
      highlights: [],
      tech: ["Python", "Scikit-learn"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/ml-algorithms` },
    },
    {
      id: "ml-feature-engineering",
      title: "ML Feature Engineering",
      subtitle: "Learning repository",
      tier: "learning",
      order: 3,
      summary:
        "Complete ML feature engineering: scaling, encoding, missing values, outlier removal, transformation, datetime features and pipelines.",
      metrics: [],
      highlights: [],
      tech: ["Python", "Pandas", "Scikit-learn"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/ml-feature-engineering` },
    },
    {
      id: "pandas-fundamentals",
      title: "Pandas Fundamentals",
      subtitle: "Learning repository",
      tier: "learning",
      order: 4,
      summary:
        "Complete Pandas practice: Series, DataFrame, data cleaning, groupby, merge, concat, pivot and CSV handling with real datasets.",
      metrics: [],
      highlights: [],
      tech: ["Python", "Pandas"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/pandas-fundamentals` },
    },
    {
      id: "numpy-fundamentals",
      title: "NumPy Fundamentals",
      subtitle: "Learning repository",
      tier: "learning",
      order: 5,
      summary:
        "Complete NumPy practice: array operations, indexing, slicing, matrix operations and more.",
      metrics: [],
      highlights: [],
      tech: ["Python", "NumPy"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/numpy-fundamentals` },
    },
    {
      id: "matplotlib-fundamentals",
      title: "Matplotlib Fundamentals",
      subtitle: "Learning repository",
      tier: "learning",
      order: 6,
      summary:
        "Complete Matplotlib visualization: bar, pie, scatter, histogram, subplots, annotations and more.",
      metrics: [],
      highlights: [],
      tech: ["Python", "Matplotlib"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/matplotlib-fundamentals` },
    },
    {
      id: "seaborn-fundamentals",
      title: "Seaborn Fundamentals",
      subtitle: "Learning repository",
      tier: "learning",
      order: 7,
      summary:
        "Complete Seaborn visualization: scatter, line, histogram, box, violin, heatmap, pairplot and more, using the real Penguins dataset.",
      metrics: [],
      highlights: [],
      tech: ["Python", "Seaborn"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/seaborn-fundamentals` },
    },
    {
      id: "python-oop-fundamentals",
      title: "Python OOP Fundamentals",
      subtitle: "Learning repository",
      tier: "learning",
      order: 8,
      summary:
        "Complete Python OOP practice: classes, inheritance, polymorphism, encapsulation, abstraction, aggregation and more.",
      metrics: [],
      highlights: [],
      tech: ["Python"],
      images: [],
      repo: { visibility: "public", url: `${GITHUB}/python-oop-fundamentals` },
    },
  ],

  // ---------------------------------------------------------- experience
  experience: [
    {
      role: "AI Engineer",
      organization: "University of Loralai",
      location: "Loralai, Pakistan",
      employmentType: "Remote",
      period: { start: "2025-02", end: "present" },
      highlights: [
        "Own the system architecture: a router agent that sends each question to the right specialized helper (LangChain, LangGraph, FastAPI)",
        "Designed the retrieval stack: Graph RAG with BM25 hybrid search and Cross-Encoder re-ranking on ChromaDB, with Valkey caching",
        "Built our own tracing and an admin dashboard (latency, cost, reliability, student votes), and set up evaluation with RAGAS and DeepEval",
        "Prepare releases with Docker and work with faculty stakeholders from requirements to deployment, with biweekly updates",
      ],
      tech: [
        "LangChain",
        "LangGraph",
        "OpenAI",
        "FastAPI",
        "ChromaDB",
        "Valkey",
        "Docker",
        "RAGAS",
        "DeepEval",
      ],
    },
  ],

  // ----------------------------------------------------------- education
  education: [
    {
      degree: "BS Computer Science",
      institution: "University of Loralai",
      period: { start: "2022-08", end: "2026-08" },
      grade: "CGPA 3.73 / 4.0",
    },
  ],

  // ------------------------------------------------------------ timeline
  timeline: [
    { year: 2022, title: "Started BS Computer Science", description: "University of Loralai" },
    {
      year: 2023,
      title: "First machine learning projects",
      description: "Laptop Price Predictor and core ML foundations",
    },
    { year: 2024, title: "Applied ML", description: "Student Performance Predictor (98% R²)" },
    {
      year: 2025,
      title: "AI Engineer, University of Loralai",
      description: "Multi-agent university chatbot and NeuroAI team lead",
    },
    { year: 2026, title: "Graduated, CGPA 3.73", description: "Open to remote AI roles" },
  ],

  // -------------------------------------------------------------- skills
  skills: [
    {
      name: "LLM & Agentic AI",
      items: [
        "LangChain",
        "LangGraph",
        "Multi-Agent Systems",
        "Tool Calling",
        "Prompt Engineering",
        "OpenAI API",
        "Claude API",
        "Hugging Face Transformers",
      ],
    },
    {
      name: "RAG & Retrieval",
      items: [
        "Graph RAG",
        "Hybrid Search (BM25 + Vector)",
        "Cross-Encoder Re-Ranking",
        "ChromaDB",
        "Redis",
        "FAISS",
      ],
    },
    {
      name: "Evaluation & Observability",
      items: ["RAGAS", "DeepEval", "LangSmith", "Hallucination Detection"],
    },
    {
      name: "Deep Learning & ML",
      items: ["PyTorch", "TensorFlow", "MONAI", "Scikit-learn", "XGBoost", "Image Segmentation"],
    },
    {
      name: "Backend & MLOps",
      items: ["Python", "FastAPI", "Docker", "GitHub Actions", "PostgreSQL", "Streamlit"],
    },
  ],
} as const satisfies SiteContent;

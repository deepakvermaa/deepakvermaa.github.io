/**
 * Structured portfolio data for Deepak Kumar Verma.
 * Projects, technical skills, and certifications can be extended here
 * without editing HTML markup.
 */

window.PORTFOLIO_DATA = {
  featuredProjects: [
    {
      id: "wrap-expert",
      name: "Wrap Expert — B2B Platform for VS Expert Manufacturers",
      categoryLabel: "Client Business Project · Full-Stack Web",
      badgeText: "Real Business Project",
      isSpotlight: true,
      categories: ["web"],
      description:
        "A real-world B2B manufacturing and wholesale web platform built for VS Expert Manufacturers (Gwalior, M.P.), showcasing their commercial aluminium foil and butter paper product lines with direct enquiry and admin operations.",
      features: [
        "Built for real business operations: B2B product catalogue, technical spec views, and manufacturing showcase",
        "Wholesale enquiry capture and direct WhatsApp/call quote workflows for commercial buyers",
        "Java 21 & Spring Boot 3 REST backend with Spring Security JWT authentication and JPA/Hibernate",
        "Protected admin dashboard for managing products, variants, categories, media uploads, and customer enquiries"
      ],
      stack: ["React 19", "Tailwind CSS", "Java 21", "Spring Boot 3", "Spring Security (JWT)", "PostgreSQL"],
      screenshot: "assets/projects/wrap-expert.png",
      screenshotAlt: "Screenshot of Wrap Expert B2B manufacturing website built for VS Expert Manufacturers",
      githubUrl: "https://github.com/deepakvermaa/wrap-expert"
    },
    {
      id: "ai-pdf-knowledge-assistant",
      name: "AI PDF Knowledge Assistant (RAG)",
      categoryLabel: "Generative AI · RAG",
      categories: ["genai", "python"],
      description:
        "An AI-powered document assistant that allows users to upload PDFs and ask questions in natural language using a Retrieval-Augmented Generation pipeline.",
      features: [
        "PDF text extraction and document chunking via LangChain",
        "Sentence Transformer embeddings and semantic search with FAISS",
        "Context-aware answer generation powered by Google Gemini",
        "Optional retrieved-context inspection and chat history management"
      ],
      stack: ["Python", "Streamlit", "Gemini API", "LangChain", "FAISS", "Sentence Transformers"],
      screenshot: "assets/projects/ai-pdf-chatbot.png",
      screenshotAlt: "Screenshot of AI PDF Knowledge Assistant answering a user question from an uploaded PDF",
      githubUrl: "https://github.com/deepakvermaa/AI-PDF-Chatbot",
      liveUrl: "https://ai-pdf-chatbot-dumk7t7yqbohlrvmpgsrxy.streamlit.app/"
    },
    {
      id: "ai-ats-resume-analyzer",
      name: "AI ATS Resume Analyzer",
      categoryLabel: "Generative AI · Structured LLM",
      categories: ["genai", "python"],
      description:
        "An AI-powered application that analyzes PDF resumes against ATS expectations and returns structured evaluation metrics, skills, and actionable feedback.",
      features: [
        "PDF resume parsing using LangChain PyPDFLoader",
        "Structured LLM output validation enforced with Pydantic schemas",
        "Automated ATS score calculation and technical skills extraction",
        "Clear breakdown of strengths, weaknesses, and improvement suggestions"
      ],
      stack: ["Python", "Streamlit", "Gemini API", "LangChain", "Pydantic", "PyPDFLoader"],
      screenshot: "assets/projects/ai-resume-analyzer.png",
      screenshotAlt: "Screenshot of AI ATS Resume Analyzer displaying candidate evaluation and 82/100 ATS score",
      githubUrl: "https://github.com/deepakvermaa/AI-Resume-Analyzer",
      liveUrl: "https://ai-resume-analyzer-e492rp5wyv5b2gehlapgrm.streamlit.app/"
    }
  ],

  projects: [
    {
      id: "okf-knowledge-assistant",
      name: "OKF Knowledge Assistant",
      categoryLabel: "Generative AI · Knowledge RAG",
      categories: ["genai", "python"],
      description:
        "Converts enterprise policy PDFs into structured Open Knowledge Format (OKF) Markdown with YAML metadata, indexed via Sentence Transformers and FAISS for Gemini-backed Q&A.",
      stack: ["Python", "Streamlit", "Gemini API", "FAISS", "Sentence Transformers", "PyYAML"],
      pipelinePreview: ["Policy PDFs", "OKF Markdown", "FAISS Index", "Gemini Answer"],
      githubUrl: "https://github.com/deepakvermaa/OKF-Knowledge-Assistant",
      liveUrl: "https://okf-knowledge-assistant.streamlit.app/"
    },
    {
      id: "jarvis-desktop-assistant",
      name: "J.A.R.V.I.S – AI Desktop Assistant",
      categoryLabel: "Python · Voice & LLM",
      categories: ["genai", "python"],
      description:
        "Voice-activated Python assistant with wake-word recognition, text-to-speech synthesis, OpenAI GPT conversational responses, NewsAPI headlines, and web automation.",
      stack: ["Python", "OpenAI API", "SpeechRecognition", "pyttsx3", "NewsAPI"],
      screenshot: "assets/projects/jarvis-assistant.png",
      screenshotAlt: "J.A.R.V.I.S AI Desktop Assistant visual preview",
      githubUrl: "https://github.com/deepakvermaa/AI-Destok-Assistant"
    },
    {
      id: "pizza-sales-report",
      name: "Pizza Sales Analysis (SQL & Power BI)",
      categoryLabel: "Data & BI",
      categories: ["data"],
      description:
        "End-to-end sales analytics solution querying transaction tables in SQL Server for KPIs and visualizing daily, monthly, size, and category revenue trends in Power BI.",
      stack: ["SQL", "Power BI", "Data Modeling", "KPI Reporting"],
      screenshot: "assets/projects/pizza-sales-bi.png",
      screenshotAlt: "Power BI dashboard showing Pizza Sales Report KPIs and trends",
      githubUrl: "https://github.com/deepakvermaa/pizza_sales_report"
    },
    {
      id: "hr-analytics-dashboard",
      name: "HR Analytics Dashboard",
      categoryLabel: "Data & BI",
      categories: ["data"],
      description:
        "Interactive Power BI workforce dashboard tracking headcount, attrition rates across age groups, education fields, salary bands, and job roles with department slicers.",
      stack: ["Power BI", "CSV Analytics", "Data Visualization"],
      screenshot: "assets/projects/hr-analytics-bi.png",
      screenshotAlt: "Power BI HR Analytics Dashboard displaying workforce attrition metrics",
      githubUrl: "https://github.com/deepakvermaa/HR-Analytics-Dashboard"
    },
    {
      id: "superstore-sales-dashboard",
      name: "Superstore Sales Dashboard",
      categoryLabel: "Data & BI",
      categories: ["data"],
      description:
        "Interactive retail BI dashboard analyzing 1.6M in sales, 175K profit, regional North America distribution, shipping modes, and customer payment segments.",
      stack: ["Power BI", "Data Visualization", "Business Intelligence"],
      screenshot: "assets/projects/superstore-sales-bi.png",
      screenshotAlt: "Power BI Superstore Sales Dashboard showing regional sales and segment breakdown",
      githubUrl: "https://github.com/deepakvermaa/Superstore-sales-dashboard"
    },
    {
      id: "laptop-rental-crm",
      name: "CRM Application for Laptop Rentals",
      categoryLabel: "CRM & Business Systems",
      categories: ["web"],
      description:
        "Customer Relationship Management application designed for laptop rental operations, covering inventory tracking, client records, and rental lifecycle management with a recorded demo walkthrough.",
      stack: ["CRM", "Database Design", "Workflow Management"],
      pipelinePreview: ["Client Intake", "Inventory", "Rental Orders", "Tracking"],
      githubUrl: "https://github.com/deepakvermaa/A-CRM-APPLICATION-FOR-LAPTOP-RENTALS"
    },
    {
      id: "boston-housing-ml",
      name: "Housing Price Prediction Notebook",
      categoryLabel: "Python · Machine Learning",
      categories: ["python", "data"],
      description:
        "Exploratory data analysis and regression modeling notebook built with Scikit-learn, Pandas, and NumPy during a Python and Machine Learning bootcamp.",
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Jupyter"],
      pipelinePreview: ["Dataset EDA", "Feature Prep", "Regression", "Evaluation"],
      githubUrl: "https://github.com/deepakvermaa/shape_ai_ML"
    },
    {
      id: "music-player-website",
      name: "Music Player Web Application",
      categoryLabel: "Web Development",
      categories: ["web"],
      description:
        "Responsive browser-based music player interface featuring dynamic playlists, play/pause/skip controls, interactive seek bar, and volume management.",
      stack: ["HTML", "CSS", "JavaScript"],
      pipelinePreview: ["Playlists", "Audio Engine", "Seekbar UI", "Responsive"],
      githubUrl: "https://github.com/deepakvermaa/music-player-website"
    },
    {
      id: "tic-tac-toe-game",
      name: "Tic-Tac-Toe Web Game",
      categoryLabel: "Web Development",
      categories: ["web"],
      description:
        "Clean browser-based Tic-Tac-Toe game implementing turn-based state management, win/draw detection logic, and instant board reset.",
      stack: ["HTML", "CSS", "JavaScript"],
      pipelinePreview: ["Grid State", "Turn Logic", "Win Check", "Reset"],
      githubUrl: "https://github.com/deepakvermaa/tic-toe-game2"
    }
  ],

  skills: [
    {
      group: "Programming Languages",
      items: ["Java", "Python", "SQL", "C++"]
    },
    {
      group: "AI & Generative AI",
      items: ["LLMs", "Generative AI", "RAG", "AI Agents", "Prompt Engineering", "Azure OpenAI", "Gemini API"]
    },
    {
      group: "Frameworks & Libraries",
      items: ["LangChain", "Flask", "Streamlit", "FAISS", "Sentence Transformers", "Pydantic", "PyPDFLoader", "Pandas", "NumPy"]
    },
    {
      group: "Databases",
      items: ["MySQL", "MongoDB"]
    },
    {
      group: "Web Technologies & Tools",
      items: ["HTML", "CSS", "JavaScript", "REST APIs", "Git", "GitHub", "Linux/Unix", "JS7", "Keystone", "VS Code"]
    },
    {
      group: "Core Concepts & Practice",
      items: ["Data Structures & Algorithms (Java)", "OOP", "DBMS", "Operating Systems", "Agile/Scrum"]
    }
  ],

  /*
   * To attach a certificate PDF or verification link later, add:
   *   issueDate: "Month YYYY",
   *   credentialId: "ID",
   *   verificationUrl: "https://...",
   *   certificateFile: "assets/docs/certificate.pdf"
   */
  certifications: [
    {
      name: "Zero Trust Certified Associate (ZTCA)",
      issuer: "Zscaler Academy",
      category: "cloud-security",
      issueDate: "May 2024",
      validity: "Valid through May 2027",
      summary: "Completed Zscaler Zero Trust Architecture learning path and certification exam."
    },
    {
      name: "Fundamentals of Cybersecurity (EDU-102)",
      issuer: "Zscaler Academy",
      category: "cloud-security",
      issueDate: "May 2024",
      summary: "Completed core cybersecurity principles, identity context, and policy enforcement modules."
    },
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      category: "cloud-security",
      summary: "Foundational cloud computing concepts covering AWS compute, storage, networking, architecture, and security."
    },
    {
      name: "Wipro Java Full Stack Program",
      issuer: "Wipro",
      category: "development",
      summary: "Built full-stack web applications using Java, Spring Boot, React, RESTful APIs, and MySQL."
    },
    {
      name: "Salesforce Developer Virtual Internship",
      issuer: "Salesforce",
      category: "development",
      summary: "Customized Salesforce applications using Apex, Visualforce, Lightning Web Components, workflows, and API integrations."
    },
    {
      name: "Salesforce Admin Virtual Internship",
      issuer: "Salesforce",
      category: "development",
      summary: "Configured CRM workflows, custom objects, security settings, reports, dashboards, and user management."
    },
    {
      name: "Celonis EMS Internship",
      issuer: "Celonis",
      category: "data-automation",
      summary: "Hands-on process mining and execution management analysis on real-world datasets to optimize workflows."
    },
    {
      name: "Blue Prism Virtual Internship",
      issuer: "Blue Prism",
      category: "data-automation",
      summary: "Built Intelligent Automation workflows using RPA tools to automate repetitive business processes."
    },
    {
      name: "Data Analytics Process Automation",
      issuer: "Alteryx",
      category: "data-automation",
      summary: "Completed analytics automation workflows covering data preparation and visualization using Alteryx Designer."
    },
    {
      name: "Tata Data Visualisation: Empowering Business",
      issuer: "Forage · Tata Consultancy Services",
      category: "data-automation",
      summary: "Completed business insight simulation designing executive-ready data visuals and leadership review questions."
    },
    {
      name: "Zero Trust Cloud Security Internship",
      issuer: "Cloud Security Virtual Internship",
      category: "cloud-security",
      summary: "Applied Zero Trust security principles, cloud access management, and compliance controls."
    },
    {
      name: "Cyber Security Virtual Internship",
      issuer: "Cyber Security Program",
      category: "cloud-security",
      summary: "Studied cybersecurity frameworks, threat mitigation, network security, and identity protection."
    },
    {
      name: "Android Developer Virtual Internship",
      issuer: "Android Developer Program",
      category: "development",
      summary: "Designed and built Android applications using Java and Kotlin with responsive UI and API integration."
    },
    {
      name: "Meta Spark AR Certificate",
      issuer: "Meta Spark AR",
      category: "development",
      summary: "Learned Augmented Reality concepts and built interactive AR filters and effects in Spark AR Studio."
    },
    {
      name: "Research Paper: \"A Review on Software Development Life Cycle\"",
      issuer: "Journal Publication",
      category: "development",
      summary: "Published academic review analyzing SDLC models, engineering methodologies, and software delivery best practices."
    }
  ]
};

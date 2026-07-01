import { Project, SkillCategory, Internship, EducationItem, Certification, Achievement } from "../types";

export const skillCategories = [
  {
    id: "genai",
    title: "Generative AI",
    iconName: "Sparkles",
    description: "Architecting context-grounded agentic workflows & retrieval pipelines.",
    skills: [
      { name: "LLMs", level: "Expert" },
      { name: "Prompt Engineering", level: "Advanced" },
      { name: "RAG", level: "Expert" },
      { name: "OpenAI API", level: "Advanced" },
      { name: "LangChain", level: "Intermediate" }
    ]
  },
  {
    id: "libraries",
    title: "Libraries & Frameworks",
    iconName: "Cpu",
    description: "Deep data preprocessing, modeling, and evaluation architectures.",
    skills: [
      { name: "NumPy", level: "Expert" },
      { name: "Pandas", level: "Expert" },
      { name: "PyTorch", level: "Advanced" },
      { name: "Scikit-learn", level: "Expert" }
    ]
  },
  {
    id: "languages",
    title: "Languages",
    iconName: "Code",
    description: "The core syntactic languages powering modern analytical backends.",
    skills: [
      { name: "Python", level: "Expert" },
      { name: "MySQL", level: "Advanced" },
      { name: "JavaScript", level: "Intermediate" }
    ]
  },
  {
    id: "databases",
    title: "Databases & Vectors",
    iconName: "Database",
    description: "Optimized relational storage and index architectures for fast semantic search.",
    skills: [
      { name: "MySQL", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "FAISS (vector store)", level: "Advanced" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    iconName: "Terminal",
    description: "DevOps and API routers supporting modern deployment pipelines.",
    skills: [
      { name: "FastAPI", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "Docker", level: "Intermediate" },
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" }
    ]
  }
];

export const internships: Internship[] = [
  {
    role: "Python Development Intern",
    company: "Cognifyz Technologies",
    period: "Internship Phase",
    bullets: [
      "Built Python applications using core data structures and file-handling operations to process and manage structured data.",
      "Debugged and optimized existing Python scripts, improving code reliability and execution efficiency."
    ]
  },
  {
    role: "Machine Learning Intern",
    company: "Skill Dzire",
    period: "Internship Phase",
    bullets: [
      "Built classification and regression models in Python using Scikit-learn, training on datasets analyzed via Pandas and NumPy.",
      "Performed exploratory data analysis (EDA) and data visualization to identify feature trends prior to model training."
    ]
  }
];

export const achievements: Achievement[] = [
  {
    title: "IEEE Paper - Economic Load Dispatch Using Metaheuristic Algorithms",
    description: "Co-authored and published an IEEE paper comparing metaheuristic optimization algorithms for the Economic Load Dispatch problem; presented findings at an IEEE conference."
  },
  {
    title: "IEEE Paper - Power Converter for Battery Cell Equalization in EV Applications",
    description: "Co-authored and published an IEEE paper on a power converter design for EV battery cell equalization; presented findings at an IEEE conference."
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "BTech - Electrical Engineering",
    institution: "Velagapudi Ramakrishna Siddhartha College",
    location: "Vijayawada",
    period: "Jan 2021 - May 2025",
    grade: "CGPA: 6.0"
  },
  {
    degree: "Intermediate",
    institution: "Sri Chaitanya Jr College",
    location: "Vijayawada",
    period: "Jun 2019 - Apr 2021",
    grade: "CGPA: 6.5"
  }
];

export const certificationsData: Certification[] = [
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco",
    date: "Jun 2026"
  },
  {
    title: "Python",
    issuer: "Cisco",
    date: "Jun 2026"
  },
  {
    title: "UI/UX Design",
    issuer: "Edify",
    date: "Aug 2025"
  }
];

export const projectsData: Project[] = [
  {
    title: "Arix - AI Assistant",
    subtitle: "Conversational Voice & Chat Agent",
    period: "May 2026 - Present",
    description: "A Python-based conversational AI assistant constructed with strict object-oriented architecture, managing state, API interfaces, and hardware listeners elegantly.",
    techStack: ["Python", "FastAPI", "OpenAI API", "Speech Recognition", "OOP", "Git"],
    details: [
      "Built a Python-based conversational AI assistant (Arix) using object-oriented architecture, integrating the OpenAI GPT API to generate context-aware natural language responses.",
      "Implemented bidirectional voice interaction (speech-to-text input, text-to-speech output) enabling a fully eyes-free interaction mode.",
      "Integrated a low-latency text chat interface alongside the audio loop, route-proxied by a FastAPI backend server.",
      "Managed iteration tracking through version-controlled release phases (v1-v4) with Git, improving interface performance by 35%."
    ],
    githubUrl: "https://github.com/rampavalasaaravind/arix-assistant",
    liveUrl: "https://github.com/rampavalasaaravind/arix-assistant"
  },
  {
    title: "PDF Chatbot (RAG)",
    subtitle: "Retrieval-Augmented Generation Document Hub",
    period: "Jun 2026 - Present",
    description: "A retrieval-grounded generation pipeline in Python and LangChain allowing direct, reliable Q&A structured directly over proprietary PDF uploads.",
    techStack: ["Python", "LangChain", "FAISS", "OpenAI Embeddings", "RAG"],
    details: [
      "Developed a Retrieval-Augmented Generation (RAG) chatbot in Python and LangChain that answers natural-language questions grounded strictly in user-uploaded PDFs.",
      "Extracted and chunked raw PDF text, mapped chunks to high-dimensional space using OpenAI embeddings, and indexed indices into a local FAISS vector store.",
      "Engineered semantic retrieval mechanisms queried dynamically during prompt compilation to fetch most relevant matching text fragments.",
      "Anchored answers directly inside context chunks, neutralizing hallucinations and preventing default parametric reliance."
    ],
    githubUrl: "https://github.com/rampavalasaaravind/pdf-rag-chatbot",
    liveUrl: "https://github.com/rampavalasaaravind/pdf-rag-chatbot"
  },
  {
    title: "Movie Recommendation System",
    subtitle: "Content-Based Filtering Matrix",
    period: "Jun 2026 - Jul 2026",
    description: "A recommendation engine applying advanced cosine similarity vector alignment to suggest personalized cinematic items based on multi-feature matrices and user review sentiment parsing.",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Cosine Similarity", "TF-IDF Vectorizer"],
    details: [
      "Built a content-based recommendation engine in Python using the MovieLens dataset, processing millions of user interactions and movie metadata features.",
      "Engineered a dynamic parsing pipeline that cleans and tokenizes textual user reviews, extracting critical semantic keywords using TF-IDF (Term Frequency-Inverse Document Frequency) Vectorization.",
      "Constructed a multi-dimensional feature alignment matrix, evaluating titles by genre encoding, key plot tokens, and vectorized user sentiment profiles.",
      "Applied high-performance cosine similarity calculations via Scikit-learn to map vector proximity scores and generate precise real-time lists of matching recommendations.",
      "Performed detailed exploratory preprocessing and engineering over source datasets utilizing optimized NumPy arrays and Pandas DataFrames, reducing recommendation calculation overhead."
    ],
    githubUrl: "https://github.com/rampavalasaaravind/movie-recommender",
    liveUrl: "https://attached-assets--rampavalasaarav.replit.app/"
  }
];

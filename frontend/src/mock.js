// Centralized mock data and localStorage helpers for the portfolio

export const STORAGE_KEYS = {
  HERO: "portfolio_hero",
  ABOUT: "portfolio_about",
  SKILLS: "portfolio_skills",
  PROJECTS: "portfolio_projects",
  EXPERIENCE: "portfolio_experience",
};

export const defaultHero = {
  name: "John Wilken",
  title: "Data Scientist & Machine Learning Enthusiast",
  tagline: "I build machine learning and NLP solutions using real-world datasets.",
  primaryCta: "View Projects",
  secondaryCta: "Download CV",
};

export const defaultAbout = {
  content:
    "I am a Data Scientist with a background in Computer Science from Universitas Lampung. I specialize in Machine Learning, NLP, embeddings-based semantic search, data analytics, and data engineering workflows. I have hands-on experience working with large-scale government datasets during my internship at BPS, building semantic search modules, forecasting models, and rule-based text processing tools. I am actively looking for Data Scientist, ML Engineer, or NLP Engineer roles.",
};

export const defaultSkills = {
  "Machine Learning & NLP": [
    "BERT",
    "RoBERTa",
    "FastText",
    "ANN",
    "Decision Tree",
    "Feature Engineering",
    "Cosine Similarity Search",
    "Embeddings",
  ],
  "Data Stack": [
    "Python",
    "Pandas",
    "NumPy",
    "PySpark",
    "Scikit-learn",
    "Matplotlib",
  ],
  Tools: ["Git", "VSCode", "Jupyter Notebook"],
};

export const defaultProjects = [
  {
    id: "p1",
    title: "Semantic Search KBKI/KBLI",
    description:
      "Embeddings-based semantic search system for KBKI/KBLI codes, enabling robust text-to-code matching on government datasets.",
    techStack: ["BERT", "RoBERTa", "FastText", "PySpark", "Cosine Similarity"],
    github: "https://github.com/placeholder/semantic-search-kbki-kbli",
    thumbnail: "Semantic search for KBKI/KBLI codes",
  },
  {
    id: "p2",
    title: "Pajak Forecasting (Decision Tree & ANN)",
    description:
      "Forecasting annual tax data with Decision Tree and ANN models, evaluated using RMSE and cross-validation.",
    techStack: ["Python", "Scikit-learn", "ANN", "Decision Tree", "Pandas"],
    github: "https://github.com/placeholder/pajak-forecasting",
    thumbnail: "Forecasting pajak data with ML models",
  },
  {
    id: "p3",
    title: "Automatic Code Module (IPAS BPS)",
    description:
      "NLP pipelines to automatically suggest classification codes in IPAS BPS using embeddings and rule-based logic.",
    techStack: ["PySpark", "NLP", "Embeddings", "Evaluation Metrics"],
    github: "https://github.com/placeholder/automatic-code-module-ipas-bps",
    thumbnail: "Automatic code suggestions for IPAS BPS",
  },
  {
    id: "p4",
    title: "Rule-Based Document Extraction",
    description:
      "Regex and rule-based toolkit for cleaning, filtering, and extracting structured information from raw documents.",
    techStack: ["Regex", "Python", "Data Cleaning"],
    github: "https://github.com/placeholder/rule-based-document-extraction",
    thumbnail: "Rule-based toolkit for document extraction",
  },
];

export const defaultExperience = [
  {
    id: "e1",
    role: "Data Science Intern",
    company: "BPS (IPAS Project)",
    period: "Internship",
    bullets: [
      "Built semantic search module for government datasets.",
      "Developed embedding pipelines using BERT/RoBERTa.",
      "Evaluated NLP models and fine-tuned search quality.",
    ],
  },
  {
    id: "e2",
    role: "Assistant Lecturer",
    company: "Universitas Lampung",
    period: "Part-time",
    bullets: [
      "Taught Machine Learning & AI fundamentals.",
      "Guided Python text processing and NLP sessions.",
      "Mentored students on applied ML projects.",
    ],
  },
];

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load from storage", key, e);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Failed to save to storage", key, e);
  }
}

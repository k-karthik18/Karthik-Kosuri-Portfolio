export const personalInfo = {
  name: "Karthik Kosuri",
  roles: [
    "AI/ML Enthusiast",
    "Full-Stack Developer",
  ],
  email: "kosurikarthik07@gmail.com",
  phone: "+91 9392969980",
  university: {
    name: "VIT-AP University",
    period: "2023 – Present",
    cgpa: "8.99",
  },
  intermediate: {
    name: "Pragati Jr. College",
    period: "2021 – 2023",
    score: "97.6%",
  },
  socials: {
    github: "https://github.com/k-karthik18",
    linkedin: "https://www.linkedin.com/in/karthik-kosuri-0764702b7/",
    email: "mailto:kosurikarthik07@gmail.com",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    role: "SDE Intern",
    company: "Glorious Enviro Space and Soft Technologies Pvt. Ltd.",
    period: "Mar 2026 – Jun 2026",
    highlights: [
      "Developed complete role-based web modules, creating dedicated dashboards and workflows for Admin, User, and Applicant profiles.",
      "Built a secure authentication and user management system using Supabase, focusing on data privacy and access control.",
      "Managed the full deployment of the web application on a Hostinger VPS (Ubuntu Linux), ensuring a stable and optimized server performance.",
    ],
  },
  {
    role: "AI/ML Intern",
    company: "Ecnodev IT Solutions Pvt. Ltd.",
    period: "Jun 2025 – Sep 2025",
    highlights: [
      "Built several Machine Learning and Generative AI projects, including a Customer Churn Prediction model, a RAG Chatbot, and a Smart Home system.",
      "Worked extensively with modern AI tools like Retrieval-Augmented Generation (RAG), Vector Databases, and embeddings to create reliable LLM applications.",
      "Contributed to an AI-powered Job Recommendation System, using deep learning to match candidate profiles with the right career opportunities.",
    ],
  },
];

export const projects = [
  {
    title: "Speech Emotion Recognition",
    subtitle: "Deep Learning",
    description:
      "Ensemble pipeline classifying emotions from ~54,800 audio samples across 4 datasets.",
    highlights: [
      "1D CNN + CNN-BiLSTM architecture",
      "92.89% accuracy, 99.46% AUC-ROC",
      "Integrated LIME (Explainable AI) for acoustic feature visualization",
    ],
    tags: ["Deep Learning", "CNN", "BiLSTM", "LIME", "Audio Processing"],
    link: "https://github.com/k-karthik18/Speech-Emotion-Recognition",
  },
  {
    title: "Pacman AI",
    subtitle: "Reinforcement Learning",
    description:
      "4 distinct AI agents for Pac-Man with real-time visualization dashboard.",
    highlights: [
      "Tabular Q-Learning, Approximate Q-Learning, SARSA, Heuristic Reflex",
      "Feature-based approximation, Bellman Equation for optimal Q-values",
      "React.js dashboard for real-time agent decision visualization",
    ],
    tags: ["Reinforcement Learning", "Q-Learning", "SARSA", "React.js"],
    link: "https://github.com/k-karthik18/PACMAN-RL",
  },
  {
    title: "Weather Prediction",
    subtitle: "Machine Learning",
    description:
      "Ensemble weather prediction system with interactive UI for day-wise rainfall prediction.",
    highlights: [
      "10,000+ records analyzed with DT / RF / SVM / Gradient Boosting",
      "Ensemble modeling improved accuracy by 12%",
      "Interactive UI for day-wise rainfall prediction",
    ],
    tags: ["Machine Learning", "Ensemble Methods", "SVM", "Random Forest"],
    link: "https://github.com/k-karthik18/Weather-Prediction-using-ML-Models",
  },
  {
    title: "React Todo Application",
    subtitle: "Frontend Web App",
    description: "A clean and efficient task management application providing a streamlined interface for tracking daily activities.",
    highlights: [
      "Standard CRUD operations for managing tasks",
      "Status tracking to mark tasks as complete or incomplete",
      "Responsive and clean UI"
    ],
    tags: ["React", "JavaScript", "HTML5", "CSS"],
    link: "https://todo-app-mu-livid-50.vercel.app/"
  },
  {
    title: "E-Commerce Website",
    subtitle: "Frontend Template",
    description: "A fully responsive, multi-page e-commerce front-end template built entirely with core web technologies.",
    highlights: [
      "Complete storefront flow including Home, Shop, Product Details, and Cart pages",
      "Custom, framework-free CSS designed to adapt across different screen sizes",
      "Semantic HTML5 markup for structural flow"
    ],
    tags: ["HTML5", "CSS3", "Responsive Design"],
    link: "https://k-karthik18.github.io/E-commerce-Website/"
  }
];

export const skills = {
  programming: {
    label: "Languages",
    items: ["Python", "Java", "SQL"],
  },
  web: {
    label: "Web Development",
    items: ["React.js", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
  },
  aiml: {
    label: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Reinforcement Learning",
      "NLP",
      "Generative AI",
    ],
  },
  databases: {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  tools: {
    label: "Data & Libraries",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "OpenAI Whisper",
      "RAG",
      "Prompt Engineering",
    ],
  },
  devDeploy: {
    label: "DevOps & Cloud",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "Hostinger VPS",
    ],
  },
};

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Generative AI Professional",
    code: "1Z0-1127-25",
    issuer: "Oracle",
    link: "https://drive.google.com/file/d/1aYVqc2-8bZumJLRgJtA76UFqy2Ur19wE/view?usp=sharing"
  },
  {
    title: "Smart India Hackathon (SIH) Participant",
    code: "2024 & 2025",
    issuer: "Government of India",
  },
];

export const publications = [
  {
    title: "Deep Learning for Speech Emotion Recognition",
    role: "Team Member / Co-Author",
    description: "Research on applying Deep Learning models to classify human emotions from speech audio signals.",
    link: "https://drive.google.com/file/d/1lwuaMsFFowqeKFFuFpi_-0STaeX2JTmM/view?usp=sharing"
  },
  {
    title: "Reinforcement Learning applied to Pac-Man",
    role: "Team Member / Co-Author",
    description: "Explored Q-learning and reinforcement learning strategies to create an intelligent agent capable of playing Pac-Man.",
    link: "https://drive.google.com/file/d/15LqZJCe_dqeNNI4-7jdm5lpmVyNWnK-h/view?usp=sharing"
  },
  {
    title: "VoxAssist: Speech-to-Text Translation",
    role: "Team Member / Co-Author",
    description: "Contributed to a speech-to-text translation system utilizing OpenAI Whisper for accurate transcription.",
    link: "https://drive.google.com/file/d/1dweeA3qDr893B8jhXsGHp6uKbHLqZanF/view?usp=sharing"
  }
];

import type { PortfolioData } from '../types/portfolio'

export const portfolioData: PortfolioData = {
  name: 'Dharshan R',
  role: 'Generative AI & Data Fresher',
  tagline:
    'I turn raw information into useful AI systems, analytical insights, and end-to-end products.',
  summary:
    'My path started in Electronics and Communication Engineering and evolved through sensors, data, and AI. Today I build grounded LLM applications, analyze data, and connect the full journey from source data to a useful decision.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/dhxrshan-r' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dharshanr6/' },
  ],
  contact: {
    confirmed: false,
  },
  skillGroups: [
    {
      title: 'AI & Language',
      skills: ['Generative AI', 'LLMs', 'LangChain', 'RAG', 'NLP', 'Agentic AI', 'Transformers'],
    },
    {
      title: 'Data & ML',
      skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'TensorFlow', 'Machine Learning', 'Feature Engineering'],
    },
    {
      title: 'Analytics & Delivery',
      skills: ['Power BI', 'MySQL', 'REST APIs', 'Exploratory Data Analysis', 'Full-stack fundamentals'],
    },
  ],
  projects: [
    {
      title: 'Intelligent Medical Diagnosis Assistant',
      shortTitle: 'Medical RAG Assistant',
      description:
        'A retrieval-grounded medical knowledge assistant designed to reduce unsupported answers from general LLMs.',
      problem:
        'General LLMs can answer medical questions confidently while still producing incorrect information.',
      approach:
        'Loaded 4,000+ pages from the Merck Manuals, split them into chunks, created embeddings, and used LangChain retrieval to provide relevant passages as LLM context.',
      technologies: ['LangChain', 'RAG', 'LLMs', 'Embeddings', 'Python'],
      evidence: 'RAG scored approximately 4.5/5 for groundedness and relevance in a prompt-engineering comparison.',
      repository: 'https://github.com/dhxrshan-r/Intelligent-Medical-Diagnosis-Assistant',
      featured: true,
      accent: 'violet',
    },
    {
      title: 'Food & Health Nutrition Analytics',
      shortTitle: 'Nutrition Analytics',
      description:
        'A MySQL-to-Power BI workflow that turns nutrition data into clear food and health insights.',
      problem:
        'Nutrition datasets contain many dimensions that are difficult to interpret without structured analysis.',
      approach:
        'Cleaned and prepared the dataset in MySQL, used joins, aggregations, CTEs, and window functions, then built an interactive three-page Power BI dashboard.',
      technologies: ['MySQL', 'SQL', 'Power BI', 'Data Modeling'],
      evidence: 'Three dashboard views cover executive overview, nutrition exploration, and health-condition analysis.',
      repository: 'https://github.com/dhxrshan-r/Food-Health-Nutrition-Analytics',
      featured: true,
      accent: 'green',
    },
    {
      title: 'Smart Research Assistant',
      shortTitle: 'Research Assistant',
      description:
        'A transformer-based assistant for summarizing technical articles and answering questions from their context.',
      problem:
        'Long technical articles make it slow to extract relevant ideas and answers.',
      approach:
        'Compared FLAN-T5 Large and TinyLlama, tested summarization and question answering, and prepared a Streamlit interface for deployment.',
      technologies: ['Transformers', 'FLAN-T5', 'TinyLlama', 'PyTorch', 'Streamlit'],
      evidence: 'The project documents model trade-offs, context limits, and deployment preparation.',
      repository:
        'https://github.com/dhxrshan-r/Smart-Research-Assistant-Transformers-and-Text-generation',
      featured: true,
      accent: 'cyan',
    },
    {
      title: 'Capstone: Social Media Analytics',
      shortTitle: 'Social Analytics',
      description:
        'A Python analytics capstone that enriches social posts and compares sentiment across politicians, topics, and hashtags.',
      problem:
        'Raw social-media text lacks the structured metadata needed for meaningful comparative analysis.',
      approach:
        'Parsed 2013 social posts, enriched the dataframe with author, location, position, sentiment, and hashtag fields, then filtered and compared sentiment patterns.',
      technologies: ['Python', 'Pandas', 'NLTK VADER', 'Feature Engineering'],
      evidence: 'Analyzed 2013 tweets and Facebook posts from United States politicians over a two-day period.',
      repository: 'https://github.com/dhxrshan-r/Capstone-Social-Media-Analytics',
      featured: true,
      accent: 'amber',
    },
    {
      title: 'Handwritten Digit Recognition',
      shortTitle: 'Digit Recognition',
      description:
        'A deep-learning notebook that trains a neural network to classify handwritten digits from the MNIST dataset.',
      problem:
        'A reliable model is needed to recognize handwritten digits from 0 to 9.',
      approach:
        'Loaded and normalized MNIST data, built a TensorFlow/Keras neural network, trained and evaluated it, then visualized predictions.',
      technologies: ['TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Deep Learning'],
      repository: 'https://github.com/dhxrshan-r/Handwritten-Digit-Recognition',
      featured: false,
      accent: 'cyan',
    },
    {
      title: 'Python Tutor Chatbot',
      shortTitle: 'Python Tutor',
      description:
        'A conversational Python tutor powered by Qwen3 that explains concepts, debugging, and placement questions.',
      problem:
        'Learners need immediate explanations and corrections for Python concepts and code.',
      approach:
        'Integrated a Qwen3 instruction model with Hugging Face Transformers and built a notebook-based conversational workflow.',
      technologies: ['Python', 'Qwen3', 'Hugging Face', 'Transformers', 'Google Colab'],
      repository: 'https://github.com/dhxrshan-r/Python-Tutor-Chatbot',
      featured: false,
      accent: 'violet',
    },
  ],
  experiences: [
    {
      role: 'Hardware Trainee',
      organization: 'Popular Systems',
      summary:
        'Observed how sensors are assembled, calibrated, tested, and quality-inspected, building a practical understanding of the journey before data reaches software.',
      skills: ['Sensors', 'Calibration', 'Testing', 'Quality inspection'],
    },
    {
      role: 'Full Stack Development Intern',
      organization: 'CodeAlpha',
      summary:
        'Built features across frontend, backend, and database layers of a web application, gaining end-to-end product development experience.',
      skills: ['Frontend', 'Backend', 'Database', 'Full-stack fundamentals'],
    },
  ],
  education: {
    degree: 'Bachelor of Engineering in Electronics and Communication Engineering',
    institution: 'RVS College of Engineering, Dindigul',
    result: 'CGPA 7.93',
  },
  achievements: [
    'Completed a six-month Generative AI specialization with hands-on projects.',
    'Played basketball at district and zonal level.',
    'Represented NCC at the Republic Day Camp in New Delhi.',
  ],
}

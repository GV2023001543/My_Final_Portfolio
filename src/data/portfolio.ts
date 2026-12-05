/**
 * Central portfolio data — generated from the current resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Yeduri Vishnuvardhan',
  displayName: 'Vishnuvardhan',
  firstName: 'Vishnuvardhan',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A YEDURI ORIGINAL',
  role: 'Software Engineering • AI / Generative AI',
  tagline: ['Software Engineering', 'AI / Generative AI'],
  intro:
    'Computer Science undergraduate with hands-on experience in software development, full-stack applications, and AI/Generative AI. Skilled in Python, JavaScript, React.js, TypeScript, SQL, and modern AI technologies. Passionate about building scalable software solutions and intelligent applications.',
  location: 'Visakhapatnam, Andhra Pradesh',
  email: 'yedurivishnuvardhan@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/yedurivishnu/',
    github: 'https://github.com/GV2023001543',
  },
  resumePdf: '/assets/vishnu_resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Yeduri Vishnuvardhan',
  },
  interests: ['Software Engineering', 'Full Stack Development', 'Generative AI', 'RAG', 'System Design'],
};

export const education = [
  {
    school: 'Gandhi Institute of Technology and Management',
    place: 'Visakhapatnam, Andhra Pradesh',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2023 – 2027',
    score: 'CGPA: 8.48 / 10',
  },
  {
    school: 'Sri Chaitanya Junior College',
    place: 'Palasa, Andhra Pradesh',
    degree: 'Board of Intermediate Education',
    period: 'June 2023',
    score: 'Percentage: 94.5',
  },
  {
    school: 'Sri Chaitanya School',
    place: 'Palasa, Andhra Pradesh',
    degree: 'State Board of Secondary Education',
    period: 'March 2021',
    score: 'Percentage: 99.3',
  },
];

export const experience = [
  {
    company: 'PrepInsta Prime',
    role: 'Python Intern',
    place: 'Remote',
    period: 'March 2024 – May 2024',
    points: [
      'Worked with Python fundamentals and applied programming concepts through practical tasks.',
      'Developed problem-solving skills through exercises and project-based learning.',
    ],
  },
  {
    company: 'RQB Technologies',
    role: 'Frontend Developer Intern',
    place: 'Remote',
    period: 'May 2026 – July 2026',
    points: [
      'Developed responsive user interfaces using React.js for web applications.',
      'Integrated an AI-powered support chatbot into a React.js application to assist users with common queries and provide contextual responses.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  problem?: string;
  solution?: string;
  challenge?: string;
  liveUrl?: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'teamdino',
    title: 'TeamDino',
    year: '2026',
    genre: 'Full Stack Development',
    logline: 'Developed a student academic platform that organizes semester-wise notes, previous question papers, and learning resources through a structured interface.',
    problem: 'Students need a structured way to find semester-specific academic resources without scattered links or unclear access permissions.',
    solution: 'Built role-based academic resource workflows with semester and subject organization, secure uploads, and controlled access.',
    challenge: 'Keeping role permissions consistent across student, contributor, and admin workflows.',
    stack: ['React.js', 'Supabase', 'PostgreSQL', 'Authentication', 'Row Level Security'],
    build: [
      'Built a full-stack student portal for accessing semester-wise notes, question papers, and study materials.',
      'Developed role-based authentication and dashboards for Students, Contributors, and Admins.',
      'Integrated Supabase Authentication, Database, and Row-Level Security (RLS) to ensure secure and scalable data access.',
    ],
    features: [
      'Role-based dashboards for Students, Contributors, and Admins',
      'Semester-wise notes and study materials',
      'Question papers accessible in a student portal',
      'Supabase Auth + Database + RLS',
    ],
    metrics: [
      { value: '3', label: 'user roles' },
      { value: 'Full-stack', label: 'student portal' },
      { value: 'RLS', label: 'secure access' },
    ],
    palette: { from: '#180817', via: '#4f2456', to: '#09080d', accent: '#ff7ad9' },
    motif: 'tenants',
  },
  {
    id: 'rag-application',
    title: 'Retrieval-Augmented Generation Application',
    year: '2026',
    genre: 'AI • RAG • LangChain',
    logline: 'Built a conversational RAG application that enables users to query uploaded documents using document chunking, embeddings, similarity search and LLM-based responses.',
    problem: 'Users need answers grounded in the content of their uploaded documents rather than isolated or generic model responses.',
    solution: 'Implemented a document ingestion and retrieval pipeline that embeds text chunks, searches semantically, and supplies relevant context to an LLM.',
    challenge: 'Balancing retrieval quality, context limits, and response relevance across different document structures.',
    stack: ['Python', 'LangChain', 'Embeddings', 'FAISS', 'LangGraph'],
    build: [
      'Built a conversational AI application enabling natural-language querying over uploaded documents using RAG.',
      'Implemented document chunking, embeddings, and cosine similarity for semantic retrieval.',
      'Developed a LangChain workflow integrating document retrieval with LLM-based response generation.',
    ],
    features: [
      'Natural-language querying over uploaded documents',
      'Document chunking and embeddings',
      'Cosine similarity semantic retrieval',
      'LangChain + LLM response generation',
    ],
    metrics: [
      { value: 'RAG', label: 'document Q&A flow' },
      { value: 'Semantic', label: 'retrieval' },
      { value: 'LLM', label: 'response generation' },
    ],
    palette: { from: '#09191e', via: '#146d7f', to: '#050b10', accent: '#5fe3ff' },
    motif: 'shield',
  },
  {
    id: 'agrigenai',
    title: 'AgriGenAI',
    year: '2026',
    genre: 'AI / Machine Learning',
    logline: 'Developed an AI-powered plant disease diagnosis and advisory system using MobileNetV2 to classify tomato leaf diseases.',
    problem: 'Farmers need a quick preliminary diagnosis of tomato leaf disease from an uploaded image.',
    solution: 'Used MobileNetV2 transfer learning to classify tomato leaf disease states and return a disease-focused advisory.',
    challenge: 'Improving reliability outside the supported tomato-leaf dataset and avoiding unsupported predictions for unrelated leaves.',
    stack: ['Python', 'TensorFlow', 'MobileNetV2', 'Computer Vision', 'Deep Learning'],
    build: [
      'Prepared and processed plant leaf image data for model training.',
      'Applied MobileNetV2 transfer learning for tomato leaf disease classification.',
      'Evaluated the model and reported a 92.33% test accuracy.',
    ],
    features: [
      'Tomato leaf image classification',
      'MobileNetV2-based deep learning pipeline',
      'Disease diagnosis and advisory output',
      'Clearly scoped support for tomato leaves',
    ],
    metrics: [
      { value: '92.33%', label: 'test accuracy' },
      { value: 'MobileNetV2', label: 'classification model' },
      { value: 'Tomato', label: 'supported leaf type' },
    ],
    palette: { from: '#08160a', via: '#1e6840', to: '#060907', accent: '#63e89a' },
    motif: 'shield',
  },
  {
    id: 'vehicle-plate-detection',
    title: 'Vehicle Number Plate Detection System',
    year: '2026',
    genre: 'AI • Computer Vision • Python',
    logline: 'Developed a computer vision application using YOLOv8 to detect and highlight vehicle number plates from uploaded traffic images.',
    problem: 'Traffic images need an automated way to locate vehicle number plates for further processing.',
    solution: 'Built a Python and YOLOv8 image pipeline that identifies plate regions and highlights detections.',
    challenge: 'Maintaining reliable detection across varying image quality, distance, and viewing angles.',
    stack: ['Python', 'YOLOv8', 'Computer Vision'],
    build: [
      'Developed a vehicle number plate detection system using Python and YOLOv8.',
      'Enabled automatic detection and highlighting of number plates from uploaded traffic images.',
      'Built as part of an AI-powered support workflow during the frontend internship.',
    ],
    features: [
      'Traffic image upload and plate detection',
      'Automatic plate highlighting',
      'YOLOv8 model-based CV pipeline',
    ],
    metrics: [
      { value: 'YOLOv8', label: 'detection model' },
      { value: 'AI', label: 'support workflow' },
    ],
    palette: { from: '#1a1203', via: '#a5640d', to: '#090807', accent: '#ffc857' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'hdfc-scholarship',
    title: 'HDFC Bank Parivartan ECSS Scholarship',
    org: 'HDFC Bank Parivartan ECSS',
    detail: 'Selected for the HDFC Bank Parivartan ECSS Scholarship for academic merit.',
    laurel: 'Academic Merit',
  },
  {
    id: 'google-ambassador',
    title: 'Google Student Ambassador 2026',
    org: 'Google',
    detail: 'Selected as a Google Student Ambassador for 2026, representing Google student initiatives and promoting awareness of AI technologies.',
    laurel: 'AI Community',
  },
  {
    id: 'quantum-valley',
    title: 'Quantum Valley Hackathon',
    org: 'Quantum Valley',
    detail: 'Semifinalist at the Quantum Valley Hackathon.',
    laurel: 'Hackathon Recognition',
  },
  {
    id: 'academic-excellence',
    title: 'Academic Excellence',
    org: 'GITAM & Sri Chaitanya',
    detail: '99.3% in secondary education, 94.5% in intermediate education, and 8.48 CGPA in B.Tech.',
    laurel: 'Academic Record',
  },
  {
    id: 'leadership',
    title: 'Leadership and Community',
    org: 'RACG Club & GITAM Communities',
    detail: 'Lead Video Editor — RACG Club. Community Admin — GITAM Beats. Community Admin — Next Gen.',
    laurel: 'Community Leadership',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string; icon?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core languages used in development and AI work',
    skills: [
      { name: 'Python', mono: 'Py', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968350.png' },
      { name: 'JavaScript', mono: 'Js', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968292.png' },
      { name: 'TypeScript', mono: 'Ts', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968381.png' },
      { name: 'SQL', mono: 'Sq', icon: '/assets/icons/sql.svg' },
      { name: 'C', mono: 'C' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces and responsive web applications',
    skills: [
      { name: 'React.js', mono: 'Re', icon: '/assets/icons/react.svg' },
      { name: 'HTML5', mono: 'Ht', icon: 'https://cdn-icons-png.flaticon.com/128/174/174854.png' },
      { name: 'CSS3', mono: 'Cs', icon: '/assets/icons/css3.svg' },
      { name: 'Tailwind CSS', mono: 'Tw', icon: 'https://cdn-icons-png.flaticon.com/128/919/919825.png' },
      { name: 'Vite', mono: 'Vi' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic and APIs',
    skills: [
      { name: 'Node.js', mono: 'No', icon: '/assets/icons/nodejs.svg' },
      { name: 'Express.js', mono: 'Ex', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968322.png' },
      { name: 'REST APIs', mono: 'Ap', icon: 'https://cdn-icons-png.flaticon.com/128/10057/10057120.png' },
      { name: 'Supabase', mono: 'Sb', icon: '/assets/icons/supabase.svg' },
    ],
  },
  {
    id: 'ai',
    title: 'AI / Generative AI',
    subtitle: 'RAG, LLMs, embeddings and CV',
    skills: [
      { name: 'RAG', mono: 'Rg', icon: 'https://cdn-icons-png.flaticon.com/128/3222/3222799.png' },
      { name: 'LangChain', mono: 'Lc', icon: 'https://cdn-icons-png.flaticon.com/128/2721/2721288.png' },
      { name: 'LLMs', mono: 'Ll', icon: 'https://cdn-icons-png.flaticon.com/128/3003/3003960.png' },
      { name: 'Embeddings', mono: 'Em', icon: 'https://cdn-icons-png.flaticon.com/128/4316/4316043.png' },
      { name: 'LangGraph', mono: 'Lg' },
      { name: 'Vector Databases', mono: 'Vd' },
      { name: 'FAISS', mono: 'Fa' },
      { name: 'YOLOv8', mono: 'Yo', icon: 'https://cdn-icons-png.flaticon.com/128/565/565310.png' },
      { name: 'OpenCV', mono: 'Cv' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Model training, data processing and deep learning',
    skills: [
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'PyTorch', mono: 'Pt' },
      { name: 'LoRA', mono: 'Lo' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured and scalable data storage',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968342.png' },
      { name: 'MongoDB', mono: 'Mg', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968672.png' },
      { name: 'Supabase', mono: 'Sb', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968387.png' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'Core software engineering fundamentals',
    skills: [
      { name: 'DSA', mono: 'Ds', icon: 'https://cdn-icons-png.flaticon.com/128/4971/4971971.png' },
      { name: 'OOP Concepts', mono: 'Oo', icon: 'https://cdn-icons-png.flaticon.com/128/11052/11052066.png' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Computer Networks', mono: 'Cn' },
      { name: 'System Design', mono: 'Sd', icon: 'https://cdn-icons-png.flaticon.com/128/10922/10922742.png' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Development, deployment and collaboration tools',
    skills: [
      { name: 'Git', mono: 'Gt', icon: 'https://cdn-icons-png.flaticon.com/128/4494/4494748.png' },
      { name: 'GitHub', mono: 'Gh', icon: 'https://cdn-icons-png.flaticon.com/128/2111/2111432.png' },
      { name: 'VS Code', mono: 'Vc', icon: 'https://cdn-icons-png.flaticon.com/128/906/906324.png' },
      { name: 'Vercel', mono: 'Ve', icon: 'https://cdn-icons-png.flaticon.com/128/953/953610.png' },
      { name: 'Docker', mono: 'Dk', icon: 'https://cdn-icons-png.flaticon.com/128/919/919853.png' },
      { name: 'Streamlit', mono: 'St' },
      { name: 'Google Colab', mono: 'Gc', icon: 'https://cdn-icons-png.flaticon.com/128/3003/3003968.png' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Retrieval-Augmented Generation Application', 'Vehicle Number Plate Detection System'],
  'JavaScript': ['TeamDino', 'RQB Technologies internship'],
  'TypeScript': ['Resume skills section'],
  SQL: ['Resume skills section'],
  'React.js': ['TeamDino', 'RQB Technologies internship'],
  'HTML5': ['Web development work'],
  'CSS3': ['Web development work'],
  'Tailwind CSS': ['Resume skills section'],
  'Node.js': ['Resume skills section'],
  'Express.js': ['Resume skills section'],
  'REST APIs': ['Resume skills section'],
  RAG: ['Retrieval-Augmented Generation Application'],
  LangChain: ['Retrieval-Augmented Generation Application'],
  LLMs: ['Retrieval-Augmented Generation Application'],
  Embeddings: ['Retrieval-Augmented Generation Application'],
  YOLO: ['Vehicle Number Plate Detection System'],
  PostgreSQL: ['Resume skills section'],
  MongoDB: ['Resume skills section'],
  Supabase: ['TeamDino'],
  DSA: ['CS fundamentals in resume'],
  'OOP Concepts': ['CS fundamentals in resume'],
  'System Design': ['Resume objective and fundamentals'],
  Git: ['Resume tools section'],
  GitHub: ['Resume tools section'],
  Vercel: ['Resume tools section'],
  Docker: ['Resume tools section'],
  'Google Colab': ['Resume tools section'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'THE BEGINNING',
    period: '2021 – 2023',
    synopsis: 'Academic foundation through secondary and intermediate education at Sri Chaitanya.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'State Board of Secondary Education — 99.3% at Sri Chaitanya School.',
        tags: ['Secondary Education', '99.3%'],
        runtime: 'Mar 2021',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'The Intermediate Stage',
        description: 'Board of Intermediate Education — 94.5% in MPC at Sri Chaitanya Junior College.',
        tags: ['MPC', '94.5%'],
        runtime: 'Jun 2023',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'COMPUTER SCIENCE JOURNEY',
    period: '2023–2025',
    synopsis: 'B.Tech in Computer Science and Engineering at GITAM, Visakhapatnam.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Started B.Tech CSE at GITAM, Visakhapatnam. Developed programming fundamentals and core CS knowledge.',
        tags: ['B.Tech', 'CSE', 'CGPA 8.48'],
        runtime: '2023–2025',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The AI Builder',
        description: 'Hands-on learning in AI and Generative AI with focus on Python, RAG, LangChain, and web development.',
        tags: ['AI', 'Generative AI', 'Python'],
        runtime: 'Current focus',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'INTERNSHIP & REAL WORK',
    period: '2024–2026',
    synopsis: 'Python internship at PrepInsta Prime and frontend development internship at RQB Technologies.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Python Internship',
        description: 'Python Intern at PrepInsta Prime (Remote) — March 2024 to May 2024.',
        tags: ['Python', 'Remote', 'Internship'],
        runtime: 'Mar 2024 – May 2024',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'The Intern',
        description: 'Frontend Developer Intern at RQB Technologies (remote) — May 2026 to July 2026.',
        tags: ['React.js', 'Remote', 'Intern'],
        runtime: 'May 2026 – Jul 2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'AI Support Bot',
        description: 'Integrated an AI-powered support chatbot into a React.js app to answer common user queries with contextual responses.',
        tags: ['AI Chatbot', 'React.js'],
        runtime: 'Internship',
        palette: jade,
      },
      {
        code: 'S03 E04',
        title: 'Number Plate Detection',
        description: 'Built a vehicle number plate detection system using Python and YOLOv8 from uploaded traffic images.',
        tags: ['YOLOv8', 'Computer Vision'],
        runtime: 'Internship',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'BUILDING PRODUCTS',
    period: '2026',
    synopsis: 'Built a student portal, an RAG-based application, and an AI detection system with practical implementation.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Student Portal',
        description: 'TeamDino — full-stack student platform with notes, question papers, role-based auth, and Supabase RLS.',
        tags: ['TeamDino', 'Supabase', 'RLS'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The RAG Builder',
        description: 'Created an RAG application for natural-language queries over uploaded documents using LangChain and embeddings.',
        tags: ['RAG', 'LangChain', 'Embeddings'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Plant Disease Model',
        description: 'AgriGenAI — MobileNetV2-based tomato leaf disease diagnosis with 92.33% test accuracy.',
        tags: ['MobileNetV2', 'TensorFlow', 'AgriGenAI'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S04 E04',
        title: 'The Vision Engineer',
        description: 'Developed a vehicle number plate detection model for automatic highlighting from uploaded images.',
        tags: ['Python', 'YOLOv8', 'AI'],
        runtime: '2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: "WHAT'S NEXT",
    period: '2026–2027',
    synopsis: 'Future goals in software engineering, advanced DSA, full-stack development, system design, and AI-powered products.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Exploring AI/Generative AI, RAG, System Design, and product-minded full-stack engineering.',
        tags: ['AI', 'System Design', 'Generative AI'],
        runtime: 'In progress',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Academic Excellence', title: 'CGPA 8.48', detail: 'B.Tech CSE — GITAM', palette: amber },
  { label: 'Intermediate Education', title: '94.5%', detail: 'Sri Chaitanya Junior College', palette: crimson },
  { label: 'School Education', title: '99.3%', detail: 'Sri Chaitanya School', palette: ocean },
  { label: 'Professional Experience', title: 'RQB Technologies', detail: 'Frontend Developer Intern', palette: violet },
  { label: 'AI Development', title: 'AgriGenAI', detail: '92.33% Test Accuracy', palette: jade },
  { label: 'Full Stack Development', title: 'TeamDino', detail: 'React.js + Supabase', palette: amber },
  { label: 'Generative AI', title: 'RAG Application', detail: 'LangChain + Embeddings', palette: ocean },
  { label: 'Google Student Ambassador', title: 'GSA 2026', detail: 'Google Student Ambassador', palette: violet },
  { label: 'Scholarship Recognition', title: 'HDFC ECSS', detail: 'HDFC Bank Parivartan ECSS', palette: jade },
  { label: 'Technical Focus', title: 'Software + AI', detail: 'Software Engineering + AI Product Development', palette: crimson },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Gandhi Institute of Technology and Management, Visakhapatnam', 'June 2023 – June 2027'],
    chips: ['CGPA 8.48'],
  },
  {
    kicker: 'Skills',
    title: 'Python-first AI builder.',
    lines: ['Python, JavaScript, TypeScript, SQL • React.js, Node.js, Express.js', 'RAG, LangChain, LLMs, Supabase, PostgreSQL'],
    chips: ['Python', 'React.js', 'RAG', 'Supabase'],
  },
  {
    kicker: 'Internship',
    title: 'Frontend Developer Intern',
    lines: ['RQB Technologies • Remote', 'May 2026 – July 2026', 'React.js • AI chatbot • YOLOv8'],
  },
  {
    kicker: 'Projects',
    title: 'Four Featured Projects',
    lines: ['TeamDino — student platform', 'RAG Application — document Q&A', 'AgriGenAI — plant disease diagnosis', 'Vehicle Number Plate Detection — YOLOv8'],
  },
  {
    kicker: 'Achievements',
    title: 'Achievements & Recognition',
    lines: ['HDFC Bank Parivartan ECSS Scholarship', 'Google Student Ambassador 2026', 'Quantum Valley Hackathon Semifinalist'],
  },
  {
    kicker: 'Profile',
    title: 'Now building',
    lines: ['AI / Generative AI • Full-stack • System Design'],
  },
];

export type ProfileId = 'vishnuvardhan' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'vishnuvardhan',
    name: 'Vishnuvardhan',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Projects', card: 'Projects', meta: `${projects.length} Featured Projects • 2026`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Highlights', meta: 'Curated professional highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Achievements', card: 'Achievements & Recognition', meta: `${achievements.length} Recognition highlights`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};

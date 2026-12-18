export const links = {
  github: 'https://github.com/Priyavarshini13',
  linkedin: 'https://www.linkedin.com/in/priyavarshini-v-269233334/',
  email: 'priyavarshinivaratharajan@gmail.com',
}

export const nav = [
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Research', 'research'],
  ['Community', 'leadership'],
  ['Credentials', 'certifications'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
] as const

export const sectionIds = ['hero', ...nav.map(([, id]) => id)] as const

export const interests = [
  'Artificial Intelligence & Machine Learning',
  'Generative AI & LLMs',
  'Agentic AI & multi-agent systems',
  'Full-Stack Development',
  'Quantum Computing',
  'Linux & Systems Programming',
  'Computer Vision & Edge AI',
  'Cloud & open-source engineering',
]

export type ArtKind = 'wave' | 'plc' | 'lattice' | 'timing' | 'circuit' | 'road' | 'sync' | 'speech'

export interface Project {
  id: string
  title: string
  short: string
  origin: string
  subtitle: string
  status: string
  art: ArtKind
  description: string
  tech: string[]
  repo?: string
  team?: string
  details?: { label: string; items: string[] }[]
  recognition?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'beehale',
    short: 'BeeHale',
    origin: 'Edge AI · Embedded',
    title: 'BeeHale',
    subtitle: 'Edge AI Hive Health Monitoring System',
    status: 'Working prototype',
    art: 'wave',
    featured: true,
    recognition: 'Silicon Labs Edge Intelligence Challenge 2026 – Second Runner-Up',
    description:
      'A working prototype exploring vibro-acoustic intelligence for monitoring beehive conditions and identifying potential colony stress and environmental anomalies — embedded systems, signal processing and edge intelligence in one device.',
    tech: ['Silicon Labs SiWx917', 'TinyML', 'TensorFlow Lite Micro', 'MFCC features', 'CNN audio analysis', 'Edge AI', 'Sensor monitoring'],
    repo: 'https://github.com/Priyavarshini13/Silicon-Labs-Company---BeeHale-Project',
  },
  {
    id: 'plc',
    short: 'PLC Code Generator',
    origin: 'Industrial automation',
    title: 'IEC 61131-3 PLC Code Generator',
    subtitle: 'AI-assisted industrial automation code generation',
    status: 'Engineering project',
    art: 'plc',
    description:
      'A platform that translates natural-language automation instructions into structured PLC code following IEC 61131-3 concepts.',
    tech: ['React', 'Python', 'FastAPI', 'Firebase', 'Gemini API'],
    repo: 'https://github.com/Priyavarshini13/Code-genaration-Narrative-to-IEC-61131',
  },
  {
    id: 'helmfp',
    short: 'HE-LMFP Designer',
    origin: 'Materials · ML',
    title: 'HE-LMFP Designer',
    subtitle: 'High-entropy doped LMFP formula and materials design',
    status: 'Internship project · ECMT',
    art: 'lattice',
    description:
      'An AI/ML-assisted platform built during my ECMT AI/ML internship to explore high-entropy LMFP material formulations and predict relevant performance properties.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Random Forest Regression'],
    repo: 'https://github.com/Priyavarshini13/High-Entropy-LMFP-Designer',
  },
  {
    id: 'tg10',
    short: 'TG10 GUI & Simulator',
    origin: 'Hardware · Desktop',
    title: 'TG10 GUI & Simulator',
    subtitle: 'Desktop control and simulation for the EKSMA TG10 timing generator',
    status: 'In development',
    art: 'timing',
    description:
      'A PySide6 interface for configuring timing parameters, visualizing waveforms and interacting with hardware over CAN communication.',
    tech: ['Python', 'PySide6', 'CAN communication', 'Hardware integration', 'Waveform visualization', 'Simulation'],
    repo: 'https://github.com/jessocj05-pixel/TG10_CAN',
  },
  {
    id: 'qshield',
    short: 'QShield',
    origin: 'Quantum · Security',
    title: 'QShield',
    subtitle: 'AI-assisted quantum cybersecurity exploration',
    status: 'Research prototype',
    art: 'circuit',
    description:
      'A research prototype exploring machine-learning-based anomaly detection in quantum circuits alongside quantum cybersecurity concepts. An exploration, not a finished production platform.',
    tech: ['Python', 'Qiskit', 'QASM', 'Random Forest', 'FastAPI', 'Streamlit', 'BB84', 'ML-KEM-768', 'ML-DSA-65'],
    repo: 'https://github.com/Priyavarshini13/QShield-Quantum-Computing-Cybersecurity-Framework',
  },
  {
    id: 'cellsync',
    title: 'CellSync AI — Adaptive AI-Assisted Battery Cell Insertion System',
    short: 'CellSync AI',
    origin: 'Robotics · Embedded AI',
    subtitle: 'Analog Devices Anveshan Fellowship 2026–2027 · Finalist',
    team: 'Team PentX · Sri Eshwar College of Engineering',
    status: 'Fellowship finalist',
    art: 'sync',
    description:
      'An AI-assisted adaptive SCARA robotic workcell designed to automate the precise insertion of cylindrical 18650/21700 battery cells into a 12-slot (2×6) holder.',
    details: [
      {
        label: 'Engineering design',
        items: [
          'Vision-based cell and slot localization using Python and OpenCV',
          'MAX32690 microcontroller-based control architecture',
          'NEMA17 stepper motor-based robotic movement',
          'Insertion resistance and abnormal-load detection using motor telemetry',
        ],
      },
      {
        label: 'Proposed / under development',
        items: [
          'Adaptive recovery workflow: Stop → Retract → Micro-adjust → Retry',
          'Embedded ML exploration for normal versus abnormal insertion classification',
          'Potential INT8 TensorFlow Lite Micro implementation',
        ],
      },
    ],
    tech: ['MAX32690', 'Python', 'OpenCV', 'NEMA17', 'Motor drivers', 'MSDK', 'CodeFusion Studio'],
  },
  {
    id: 'pavelink',
    title: 'PaveLink — AI-Powered Road Damage Detection System',
    short: 'PaveLink',
    origin: 'Computer vision',
    subtitle: 'Road infrastructure monitoring with YOLOv8 (2026)',
    status: 'Computer vision project',
    art: 'road',
    description:
      'A computer vision and deep learning-based road infrastructure monitoring system using a custom-trained YOLOv8 object detection model to identify potholes and road surface defects.',
    details: [
      {
        label: 'Features',
        items: [
          'Image-based road damage detection',
          'Video-based road damage analysis',
          'Live webcam pothole detection',
          'Bounding box visualization',
          'Confidence score prediction',
          'Custom-trained YOLOv8 model',
        ],
      },
    ],
    tech: ['Python', 'YOLOv8', 'PyTorch', 'OpenCV', 'NumPy'],
    repo: 'https://github.com/Priyavarshini13/PaveLink_CV',
  },
  {
    id: 'cognitive-robot',
    title: 'Autonomous Mobile Cognitive Robot',
    short: 'Cognitive Robot',
    origin: 'Robotics · HRI',
    subtitle: 'Personalized gesture-to-speech communication',
    status: 'Research manuscript',
    art: 'speech',
    description:
      'An autonomous mobile cognitive robot for personalized gesture-to-speech communication. The associated research paper is listed under Research & Open Source.',
    tech: [],
  },
]

export interface Experience {
  org: string
  role: string
  place: string
  dates: string
  tag: string
  program?: string
  project: string
  badges?: string[]
  text: string
  points: string[]
  tech: string[]
  featured?: boolean
}

export const experience: Experience[] = [
  {
    org: 'C-DAC – Centre for Development of Advanced Computing',
    role: 'Quantum Research Intern',
    place: 'Bengaluru',
    dates: 'September 2026 – February 2027',
    tag: 'National quantum research',
    program: 'QC RISE — Cohort II (2026–2027)',
    project: 'Photonic Quantum Processor Development',
    badges: ['National-level selection', 'FQCI · IISc Bengaluru', 'National Quantum Mission', 'Six-month internship', 'Stipend ₹15,000'],
    text: "Selected nationally, across India, as an intern in the second cohort of QC RISE. The internship is associated with the Foundation for Quantum Computing and Innovation (FQCI) at IISc Bengaluru, is supported through India's National Quantum Mission, and is hosted at C-DAC, Bengaluru.",
    points: [
      'Worked on software and control systems for quantum computing hardware.',
      'Worked on TG10 timing generator simulation and control software.',
      'Explored FPGA-related concepts and quantum hardware control.',
      'Worked with Python, PySide6 and hardware communication concepts.',
    ],
    tech: ['Python', 'PySide6', 'FPGA concepts', 'Hardware communication'],
    featured: true,
  },
  {
    org: 'ECMT',
    role: 'AI/ML Intern',
    place: '',
    dates: 'June 2026 – November 2026',
    tag: 'AI/ML',
    project: 'HE-LMFP Designer',
    text: 'Developed an AI/ML-based material property prediction and design application for exploring high-entropy doped LMFP formulations.',
    points: [],
    tech: ['Python', 'Machine Learning', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL / Supabase'],
  },
  {
    org: 'Infosys Springboard',
    role: 'AI Intern',
    place: '',
    dates: 'July 2026 – August 2026',
    tag: 'AI',
    project: 'Cognitive Alarm System',
    text: 'Worked on a Cognitive Alarm System using the Infosys Springboard AI engine.',
    points: [],
    tech: [],
  },
]

export const skills = [
  { title: 'AI/ML', icon: 'brain', items: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Generative AI', 'LLMs', 'Agentic AI', 'Computer Vision', 'Edge AI'] },
  { title: 'Software Engineering & Full Stack', icon: 'code', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'React', 'FastAPI', 'REST APIs', 'SQL', 'PostgreSQL', 'MySQL', 'SQLite', 'Git and GitHub'] },
  { title: 'Linux & Systems', icon: 'terminal', items: ['Linux', 'Ubuntu', 'Shell scripting', 'C systems programming', 'Process management', 'File handling system calls', 'IPC', 'Semaphores', 'Mutexes', 'Networking', 'Operating Systems concepts'] },
  { title: 'Quantum Computing', icon: 'atom', items: ['Quantum Computing', 'Qiskit', 'Quantum Circuits'] },
] as const

export const researchInterests = ['Quantum Machine Learning', 'Quantum Cybersecurity', 'Networking', 'AI Safety', 'Agentic AI', 'Edge AI', 'Intelligent systems']

export const leadership: { role: string; org: string; mark: string; note?: string }[] = [
  { role: 'Google Gemini Student Ambassador', org: 'Google', mark: 'G' },
  { role: 'Adobe Student Campus Ambassador', org: 'Adobe', mark: 'A' },
  { role: 'Qiskit Advocate – Basic/Blue', org: 'Qiskit community', mark: 'Q' },
  { role: 'College Representative', org: 'Tamil Nadu Java User Group (TNJUG)', mark: 'J' },
  { role: 'Student Coordinator', org: 'Centre for International Relations', mark: 'C' },
  { role: 'Forward Program Learner', org: 'McKinsey.org', mark: 'M', note: 'Professional development and learning program' },
]

export const certifications = [
  { name: 'AWS Cloud Practitioner', tag: 'Cloud' },
  { name: 'Oracle Agentic AI Foundations Associate', tag: 'Agentic AI' },
  { name: 'Oracle Java Certification', tag: 'Java' },
  { name: 'NVIDIA Deep Learning Fundamentals', tag: 'Deep Learning' },
  { name: 'IBM Generative AI', tag: 'GenAI' },
  { name: 'CCNA Networking Basics', tag: 'Networking' },
  { name: 'IIT Bombay C/C++', tag: 'C / C++' },
  { name: 'Cambridge Linguaskill', tag: 'English' },
]

export interface Achievement {
  year?: string
  title: string
  subtitle?: string
  results: string[]
  prize?: string
  project?: string
  note?: string
}

export const achievements: Achievement[] = [
  { year: '2026', title: 'Silicon Labs Edge Intelligence Challenge', results: ['Second Runner-Up'], prize: '₹1,00,000', project: 'BeeHale — Edge AI Hive Health Monitoring System' },
  { year: '2026', title: 'TNWISE', results: ['Top 3'], prize: '₹10,000', project: 'BeeHale' },
  { year: '2026', title: 'ICPCAlgoQueen — The Girls\' Programming Cup', results: ['Top 249 overall across India', 'Rank 1 in my college'] },
  { year: '2026–2027', title: 'Analog Devices Anveshan Fellowship', results: ['Finalist'], project: 'CellSync AI' },
  { year: '1 Aug 2026', title: 'Handloom Hackathon', subtitle: 'Ministry of Textiles', results: ['Top 10'], project: 'Nooliq' },
  { year: '2025', title: 'National Entrepreneurship Challenge', subtitle: 'IIT Bombay', results: ['Top 10'], note: 'Represented my college in the competition.' },
  { year: '2025–2026', title: 'MSME 5.0 and MSME 6.0', subtitle: 'Micro, Small and Medium Enterprises', results: ['Finalist in both editions'], note: 'MSME 5.0: April 2025 · MSME 6.0: May 2026' },
]

export const alsoRecognition = ['GHCI Scholar 2027', 'CodeChef 3-star', 'LeetCode problem-solving profile']

export const researchPaper = {
  title: 'An Autonomous Mobile Cognitive Robot for Personalized Gesture-to-Speech Communication',
  status: 'Submitted',
  note: 'Research paper (manuscript) submitted for evaluation, associated with my autonomous mobile cognitive robot project.',
}

export const grants = [
  'E-Biotongue Patch: A Wearable Triboelectric Bioelectronic Tongue for Taste Restoration and Multifunctional Oral Health Monitoring',
  'BeeHale — Edge ML-Based Beehive Health Monitoring System',
]

export const codingProfiles = [
  { name: 'LeetCode', mark: 'LC', url: 'https://leetcode.com/u/PriyavarshiniV/' },
  { name: 'CodeChef', mark: 'CC', url: 'https://www.codechef.com/users/vpriya2006' },
  { name: 'SkillRack', mark: 'SR', url: 'http://www.skillrack.com/profile/514670/a0f38ab059feb49dc392f79bff0f0ee4df3af720' },
  { name: 'HackerRank', mark: 'HR', url: 'https://www.hackerrank.com/profile/priyavarshiniva1' },
]

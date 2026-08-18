const mongoose = require('mongoose');
const dotenv = require('dotenv');
const KnowledgeBase = require('../models/KnowledgeBase');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const articles = [
  {
    title: "Class 10 Stream Selection Guide: Science, Commerce, or Arts?",
    category: "Academic Pathways",
    tags: ["class 10", "stream selection", "science", "commerce", "arts", "humanities"],
    content: `Choosing your stream after Class 10 is an exciting foundational step.
1. Science (PCM / PCB / PCMB):
- Best for students interested in Engineering, Medicine, Pure Sciences, Architecture, Computer Science, and Data Science.
- Requires analytical consistency in Mathematics and conceptual clarity in Physics, Chemistry, and Biology.
2. Commerce (with or without Mathematics):
- Ideal for Careers in Chartered Accountancy (CA), Investment Banking, Corporate Finance, Business Management (BBA/MBA), and Entrepreneurship.
- Core subjects include Accountancy, Business Studies, Economics, and Financial Mathematics.
3. Arts / Humanities:
- High-growth pathways in Corporate & Litigation Law (BA LLB), Civil Services (UPSC), UI/UX Design, Clinical Psychology, Journalism, Public Policy, and International Relations.
- Core subjects include Political Science, Psychology, Sociology, History, and Literature.`,
    status: "active"
  },
  {
    title: "High-Growth Biology Careers Without NEET / MBBS",
    category: "Healthcare & Life Sciences",
    tags: ["biology", "medicine", "without neet", "biotechnology", "pharmacy", "biomedical"],
    content: `Many students love biology but do not want to endure 10+ years of hospital medical practice. Top alternative pathways include:
1. Biotechnology & Genetic Engineering (B.Tech / B.Sc Biotech): Researching vaccines, gene therapies, biofuels, and agricultural yields in research labs.
2. Pharmacy (B.Pharm / Pharm.D): Formulating new medications, managing clinical trials, and drug regulatory quality assurance in multinational pharma companies.
3. Biomedical Engineering (B.Tech Biomedical): Designing medical electronics, robotic prosthetics, MRI machines, and artificial heart valves.
4. Bioinformatics & Computational Biology: Using computer algorithms and Python to map DNA sequences and model disease proteins.
5. Clinical Psychology & Behavioral Sciences (B.A./B.Sc Psychology): Diagnosing behavioral health, counseling, and organizational cognitive science.`,
    status: "active"
  },
  {
    title: "Can I Become a Software Engineer If My Math is Weak?",
    category: "Technology",
    tags: ["software engineering", "math", "coding", "programming", "web development"],
    content: `Yes! While advanced theoretical computer science (like cryptography or graphics rendering) uses high-level math, 80%+ of modern software engineering relies on logical breakdown, algorithmic structuring, and architectural design rather than complex calculus.
- What matters most: Breaking down large problems into small steps, understanding data flow, and mastering language syntax (Python, JavaScript, Java).
- Practical pathways: Full-stack web development, mobile app engineering, cloud DevOps, and software testing require solid discrete logic, not university-level calculus.
- Actionable advice: Practice building real projects (e.g. todo apps, games, mini portfolio sites) and strengthen basic school arithmetic and algebra.`,
    status: "active"
  },
  {
    title: "Engineering vs. Product Design: Which Path Suits You?",
    category: "Career Comparison",
    tags: ["engineering", "design", "ui/ux", "product design", "technology"],
    content: `Comparing Engineering vs Design:
- Engineering Mindset: Focuses on technical feasibility, performance, system architecture, scalability, and code optimization.
- Design Mindset: Focuses on user empathy, visual hierarchy, ergonomics, seamless usability, and brand emotion.
- Synergy in Tech: Engineers and Product Designers collaborate daily. Designers create wireframes and UI prototypes in Figma; engineers turn those prototypes into scalable code.
- How to choose: If you love solving analytical equations and building technical machinery/code, choose Engineering. If you love understanding user behavior and crafting beautiful visual solutions, choose Design.`,
    status: "active"
  },
  {
    title: "Major Entrance Exams Directory in India for Secondary Students",
    category: "Exams & Admissions",
    tags: ["entrance exams", "jee", "neet", "clat", "uceed", "cuet"],
    content: `Key national entrance exams after Class 12:
1. Engineering: JEE Main & JEE Advanced (for IITs/NITs), BITSAT, State CETs.
2. Medical & Dental: NEET-UG (MBBS, BDS, BAMS, BHMS).
3. Law: CLAT (Common Law Admission Test for NLUs), AILET (NLU Delhi), LSAT India.
4. Design & Architecture: UCEED (IIT Bombay/Delhi), NID DAT (National Institute of Design), NIFT (Fashion), NATA (Architecture).
5. Central Universities: CUET UG (Admission to top central universities for Arts, Science, Commerce).
6. Chartered Accountancy: CA Foundation exam by ICAI (registration open after Class 10/12).`,
    status: "active"
  },
  {
    title: "Alternative Routes & Non-Traditional Career Entry",
    category: "Alternative Pathways",
    tags: ["bootcamps", "certifications", "self-taught", "diplomas", "alternative"],
    content: `Traditional 4-year university degrees are no longer the only route into high-paying industries:
1. Coding & UX Bootcamps: 6–9 month intensive practical programs focused on building verified portfolios and securing entry-level tech roles.
2. Polytechnic Diplomas: 3-year technical diplomas after Class 10 with lateral entry directly into the 2nd year of Engineering (B.Tech).
3. Industry Cloud & Security Certifications: Globally recognized credentials like AWS Certified Developer, CompTIA Security+, and Cisco CCNA.
4. Freelance & Open Source Portfolios: Demonstrated work on GitHub, Behance, or Kaggle frequently bypasses strict degree requirements for startups and tech agencies.`,
    status: "active"
  }
];

const seedKnowledge = async () => {
  try {
    await KnowledgeBase.deleteMany({});
    await KnowledgeBase.insertMany(articles);
    console.log(`Successfully seeded ${articles.length} Knowledge Base articles!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding knowledge base:', error);
    process.exit(1);
  }
};

seedKnowledge();

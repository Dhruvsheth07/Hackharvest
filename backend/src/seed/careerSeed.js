const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Career = require('../models/Career');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const standardRoadmap = (field, schoolSubjects, degreeName, certs, entryJob, midJob, seniorJob) => [
  {
    stage: "Class 9–10",
    title: "Foundations & Exploration",
    skills: ["Critical Thinking", "Basic Logic", "Curiosity in " + field],
    subjects: ["Mathematics", "Science", "English", "Social Studies"],
    activities: [
      "Participate in science & quiz competitions",
      "Read introductory articles and watch documentaries on " + field,
      "Explore foundational digital & research tools"
    ],
    milestones: ["Strong basic academic foundation (>= 75%)", "Identify primary interests in " + field]
  },
  {
    stage: "Class 11–12",
    title: "Stream Specialization",
    skills: ["Analytical Ability", "Problem Solving", "Domain Core Concepts"],
    subjects: schoolSubjects,
    activities: [
      "Prepare for competitive entrance exams (if applicable)",
      "Join student clubs, science fairs, or hobby projects",
      "Build early foundational portfolio / certifications"
    ],
    milestones: ["Class 12 Board Exams", "Entrance Exam clearances"]
  },
  {
    stage: "College / Degree",
    title: "Higher Education & In-depth Mastery",
    skills: ["Advanced Core Skills", "Technical Competence", "Collaboration"],
    subjects: [degreeName, ...certs],
    activities: [
      "Complete major academic coursework and practical labs",
      "Participate in hackathons, moots, case competitions, or clinical postings",
      "Contribute to real-world projects or research papers"
    ],
    milestones: ["Complete degree with strong GPA", "Build solid capstone projects"]
  },
  {
    stage: "Internships & Practical Training",
    title: "Industry Immersion",
    skills: ["Workplace Communication", "Teamwork", "Applied Problem Solving"],
    subjects: ["Industry Tools", "Workplace Standards", "Portfolio Development"],
    activities: [
      "Summer internships or apprenticeships",
      "Mentorship from experienced professionals in " + field,
      "Build industry-ready resume and portfolio"
    ],
    milestones: ["Complete 1-2 verified internships", "Acquire professional recommendations"]
  },
  {
    stage: "First Job (Entry Level)",
    title: "Launching Your Career",
    skills: ["Professional Execution", "Time Management", "Continuous Learning"],
    subjects: [entryJob + " Responsibilities"],
    activities: [
      "Work under senior supervision to deliver quality outputs",
      "Learn internal workflows, agile practices, and domain ethics",
      "Network within industry associations"
    ],
    milestones: ["First full-time role as " + entryJob, "Consistent performance reviews"]
  },
  {
    stage: "Long-term Career Growth",
    title: "Leadership & Mastery",
    skills: ["Strategic Decision Making", "Mentorship", "Innovation Leadership"],
    subjects: [seniorJob + " Strategy"],
    activities: [
      "Lead cross-functional teams and major initiatives",
      "Publish thought leadership, speak at conferences, or start a venture",
      "Drive organizational impact"
    ],
    milestones: ["Promotion to " + midJob + " -> " + seniorJob, "Recognized industry contributor"]
  }
];

const careersData = [
  // 1. Technology - Software Engineer
  {
    name: "Software Engineer",
    category: "Technology",
    description: "Design, build, test, and maintain computer software systems, applications, and operating platforms.",
    simpleOverview: "Software engineers use code to build apps, games, websites, and systems that power modern everyday life on computers and smartphones.",
    requiredAptitude: { Numerical: 80, Logical: 85, Verbal: 60, Spatial: 65 },
    requiredInterests: ["Technology", "Science", "Creativity"],
    requiredSubjects: ["Mathematics", "Computer Science", "Physics"],
    skills: ["Programming (Python/Java/JS)", "Data Structures & Algorithms", "System Design", "Problem Solving", "Git & Version Control"],
    educationRoutes: [
      "Class 10 -> Class 11-12 (PCM) -> B.Tech / B.E. in Computer Science (4 Years) -> Software Engineer",
      "Class 10 -> Class 11-12 -> BCA (3 Years) -> MCA (2 Years) -> Software Engineer"
    ],
    alternativeRoutes: [
      "Intensive 6-9 month Full-Stack Coding Bootcamp + Open Source Portfolio",
      "Self-Taught programming through online certifications and freelance projects"
    ],
    workAreas: ["Web Development", "Mobile Applications", "Cloud Computing", "AI/ML Systems", "Cybersecurity", "Embedded Systems"],
    careerGrowth: "High global demand with exponential compensation growth from junior to executive engineering roles.",
    growthStages: ["Junior Developer", "Software Engineer (SDE-II)", "Senior Software Engineer", "Tech Lead / Principal Engineer", "Engineering Manager / VP of Engineering"],
    roadmap: ["Learn Python/C++ in school", "Prepare for Engineering Entrances (JEE/State CET)", "Pursue B.Tech in CS", "Build Git projects and DSA skills", "Complete internships", "Join as SDE-I"],
    structuredRoadmap: standardRoadmap(
      "Software Engineering",
      ["Physics", "Chemistry", "Mathematics", "Computer Science"],
      "B.Tech / B.E. in Computer Science & Engineering",
      ["Data Structures", "System Architecture", "Cloud (AWS/GCP)"],
      "Junior Software Engineer",
      "Senior Software Engineer",
      "Engineering Architect / VP of Tech"
    ),
    challenges: [
      "Rapidly changing technologies require continuous self-learning",
      "Screen fatigue and high-pressure release deadlines"
    ],
    faqs: [
      { question: "Do I need to be a math genius?", answer: "No, logical reasoning and problem breakdown are far more important than complex calculus." },
      { question: "Can I get a job without a CS degree?", answer: "Yes, many tech startups value demonstrated portfolio projects and problem-solving skills." }
    ]
  },

  // 2. Technology - Data Scientist
  {
    name: "Data Scientist",
    category: "Technology",
    description: "Analyze massive amounts of raw data using statistical models, algorithms, and machine learning to uncover actionable business insights.",
    simpleOverview: "Data Scientists are digital detectives who use math and code to find hidden patterns in big data and predict future trends.",
    requiredAptitude: { Numerical: 90, Logical: 85, Verbal: 65, Spatial: 50 },
    requiredInterests: ["Technology", "Science", "Research"],
    requiredSubjects: ["Mathematics", "Statistics", "Computer Science"],
    skills: ["Python/R", "Machine Learning & AI", "Data Visualization", "SQL & Database Querying", "Statistical Modeling"],
    educationRoutes: [
      "Class 11-12 (PCM/Statistics) -> B.Sc / B.Tech in Data Science / Mathematics -> M.Sc in Data Analytics",
      "B.Tech Computer Science -> Specialized Post-Graduate Diploma in AI/Data Science"
    ],
    alternativeRoutes: ["Online MicroMasters in Data Science with a strong Kaggle competition portfolio"],
    workAreas: ["FinTech", "E-Commerce", "Healthcare Analytics", "Autonomous Vehicles", "Sports Analytics"],
    careerGrowth: "Considered one of the most lucrative and future-proof careers in tech.",
    growthStages: ["Junior Data Analyst", "Data Scientist", "Senior Data Scientist", "Lead AI/ML Scientist", "Chief Data Officer (CDO)"],
    roadmap: ["Excel in 11-12th Mathematics", "Learn Python, Pandas, and SQL", "Study Statistics in college", "Build end-to-end ML models", "Publish datasets on Kaggle"],
    structuredRoadmap: standardRoadmap(
      "Data Science",
      ["Mathematics", "Statistics", "Computer Science", "Physics"],
      "B.Sc/B.Tech in Data Science / Statistics",
      ["Machine Learning", "Deep Learning", "SQL", "Tableau/PowerBI"],
      "Junior Data Analyst / Associate Scientist",
      "Senior Data Scientist",
      "Head of Data Science / Chief Analytics Officer"
    ),
    challenges: [
      "High mathematical and statistical rigor required",
      "Explaining complex algorithm results to non-technical stakeholders"
    ],
    faqs: [
      { question: "How is it different from a software engineer?", answer: "Software engineers build systems; data scientists extract mathematical insights and train models from data." }
    ]
  },

  // 3. Healthcare - Doctor (MBBS)
  {
    name: "Doctor (MBBS)",
    category: "Healthcare",
    description: "Diagnose illnesses, prescribe treatments, perform surgeries, and promote preventive healthcare to save and improve lives.",
    simpleOverview: "Doctors examine sick individuals, understand symptoms, perform treatments, and guide patients back to healthy living.",
    requiredAptitude: { Numerical: 70, Logical: 75, Verbal: 75, Spatial: 80 },
    requiredInterests: ["Healthcare", "Science", "Social Services"],
    requiredSubjects: ["Biology", "Chemistry", "Physics"],
    skills: ["Clinical Diagnostics", "Empathy & Patient Care", "Decision Making Under Pressure", "Pharmacology", "Ethical Integrity"],
    educationRoutes: [
      "Class 10 -> Class 11-12 (PCB) -> NEET UG -> MBBS (5.5 years including 1-year internship) -> NEET PG -> MD/MS (3 years)"
    ],
    alternativeRoutes: ["BDS (Dental)", "BAMS (Ayurveda)", "BHMS (Homeopathy)", "Physiotherapy (BPT)"],
    workAreas: ["Government Hospitals", "Private Super-Specialty Clinics", "Military Medical Corps", "Medical Research", "Public Health Administration"],
    careerGrowth: "Lifelong stability, immense societal respect, and continuous career progression with specialization.",
    growthStages: ["Junior Resident / Intern", "Medical Officer", "Senior Resident Specialist (MD/MS)", "Consultant Surgeon/Physician", "Chief Medical Officer (CMO) / Hospital Director"],
    roadmap: ["Focus on PCB in Class 11-12", "Prepare for NEET-UG", "Complete 4.5 years MBBS + 1 year rotating internship", "Specialize via MD/MS/DNB", "Practice as Consultant"],
    structuredRoadmap: standardRoadmap(
      "Medicine & Surgery",
      ["Biology", "Chemistry", "Physics", "English"],
      "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
      ["Anatomy", "Physiology", "Pathology", "Clinical Pharmacology"],
      "Junior Resident Doctor",
      "Consultant Specialist Physician/Surgeon",
      "Chief Medical Officer / Department Chair"
    ),
    challenges: [
      "Extensive training period (8-10+ years before full independence)",
      "High emotional and physical demands with long working hours"
    ],
    faqs: [
      { question: "Is NEET mandatory?", answer: "Yes, NEET-UG is the sole qualifying exam for MBBS admissions in India." }
    ]
  },

  // 4. Healthcare - Pharmacist
  {
    name: "Pharmacist",
    category: "Healthcare",
    description: "Prepare and dispense medications, ensure drug safety, consult patients on side effects, and assist drug development.",
    simpleOverview: "Pharmacists are medicine experts who make sure patients get the correct medications, right dosages, and know how to take them safely.",
    requiredAptitude: { Numerical: 75, Logical: 70, Verbal: 75, Spatial: 60 },
    requiredInterests: ["Healthcare", "Science"],
    requiredSubjects: ["Chemistry", "Biology", "Mathematics"],
    skills: ["Drug Formulation", "Patient Counseling", "Quality Assurance", "Regulatory Compliance"],
    educationRoutes: [
      "Class 11-12 (PCB/PCM) -> B.Pharm (4 Years) -> M.Pharm (2 Years) or Pharm.D (6 Years)"
    ],
    alternativeRoutes: ["Diploma in Pharmacy (D.Pharm - 2 years) for retail pharmacy licensure"],
    workAreas: ["Pharmaceutical Companies", "Hospital Pharmacies", "Research & Development", "Drug Regulatory Bodies"],
    careerGrowth: "Consistent demand across pharmaceutical manufacturing, retail healthcare, and clinical trials.",
    growthStages: ["Trainee Pharmacist", "Quality Control / Regulatory Pharmacist", "Clinical Research Associate", "Production Manager", "Director of Pharmaceutical R&D"],
    roadmap: ["Strong grasp of Chemistry in 11-12", "Join B.Pharm program", "Obtain State Pharmacy Council license", "Work in hospital or clinical R&D"],
    structuredRoadmap: standardRoadmap(
      "Pharmacy & Pharmacology",
      ["Chemistry", "Biology", "Physics", "Mathematics"],
      "B.Pharm / Pharm.D",
      ["Organic Chemistry", "Pharmacotherapeutics", "Biochemistry"],
      "Hospital / Production Pharmacist",
      "Senior Regulatory / R&D Specialist",
      "Pharmaceutical Plant Director"
    ),
    challenges: ["Strict zero-error tolerance when dispensing potent medications"],
    faqs: [{ question: "Can a pharmacist open a business?", answer: "Yes, licensed pharmacists can start their own chemist retail stores or pharma distribution units." }]
  },

  // 5. Engineering - Mechanical Engineer
  {
    name: "Mechanical Engineer",
    category: "Engineering",
    description: "Design, analyze, manufacture, and maintain mechanical systems, machinery, vehicles, and thermal devices.",
    simpleOverview: "Mechanical engineers design physical machines — from high-speed sports cars and airplanes to robotics, power plants, and renewable energy devices.",
    requiredAptitude: { Numerical: 85, Logical: 80, Verbal: 55, Spatial: 90 },
    requiredInterests: ["Engineering", "Science", "Technology"],
    requiredSubjects: ["Physics", "Mathematics", "Chemistry"],
    skills: ["CAD/CAM (SolidWorks/AutoCAD)", "Thermodynamics", "Robotics & Automation", "Material Science", "Mechatronics"],
    educationRoutes: [
      "Class 10 -> Class 11-12 (PCM) -> JEE / State CET -> B.Tech in Mechanical Engineering (4 Years) -> M.Tech / MS"
    ],
    alternativeRoutes: ["Diploma in Mechanical Engineering -> Lateral Entry into 2nd Year B.Tech"],
    workAreas: ["Automotive & Electric Vehicles", "Aerospace & Defense", "Robotics & Manufacturing", "Energy & HVAC", "Heavy Machinery"],
    careerGrowth: "Evergreen engineering branch with huge opportunities in EV, automation, and green energy.",
    growthStages: ["Graduate Engineer Trainee (GET)", "Design / Production Engineer", "Senior Mechanical Engineer", "Project Lead", "Chief Technology Officer (Hardware)"],
    roadmap: ["Master Newtonian mechanics in 11-12", "Crack JEE/State Entrances", "Master 3D CAD and simulation software", "Complete manufacturing plant internships"],
    structuredRoadmap: standardRoadmap(
      "Mechanical & Automobile Engineering",
      ["Physics", "Mathematics", "Chemistry"],
      "B.Tech in Mechanical Engineering",
      ["CAD Modelling", "Finite Element Analysis (FEA)", "Automation"],
      "Junior Design Engineer",
      "Senior Systems Engineer",
      "Chief Mechanical Architect"
    ),
    challenges: ["Balancing strict safety margins with manufacturing cost constraints"],
    faqs: [{ question: "Is it only about cars?", answer: "No, it encompasses aerospace, medical devices, robotics, heating/cooling systems, and nanotechnology." }]
  },

  // 6. Engineering - Civil Engineer
  {
    name: "Civil Engineer",
    category: "Engineering",
    description: "Plan, design, supervise, and construct infrastructure projects like bridges, highways, airports, dams, and smart cities.",
    simpleOverview: "Civil engineers create the physical backbone of our world: tall skyscrapers, mega bridges, clean water networks, and smart transit systems.",
    requiredAptitude: { Numerical: 85, Logical: 75, Verbal: 55, Spatial: 90 },
    requiredInterests: ["Engineering", "Science"],
    requiredSubjects: ["Mathematics", "Physics"],
    skills: ["Structural Analysis", "AutoCAD / Revit", "Project Management", "Surveying & Geotechnical Analysis", "Sustainable Construction"],
    educationRoutes: ["Class 11-12 (PCM) -> B.Tech / B.E. in Civil Engineering (4 Years) -> M.Tech in Structural Engineering"],
    alternativeRoutes: ["Polytechnic Diploma in Civil Engineering + Site Experience"],
    workAreas: ["Construction Companies (L&T, Tata Projects)", "Government Infrastructure (PWD, NHAI, Railways)", "Urban Planning Consultancies"],
    careerGrowth: "High demand with continuous government and private investments in infrastructure worldwide.",
    growthStages: ["Site Engineer / Junior Estimator", "Structural Design Engineer", "Project Manager", "Chief Infrastructure Engineer", "Managing Director"],
    roadmap: ["Study PCM in high school", "Join Civil Engineering program", "Learn AutoCAD and structural modeling", "Work on on-site construction projects"],
    structuredRoadmap: standardRoadmap(
      "Civil & Structural Engineering",
      ["Physics", "Mathematics", "Chemistry"],
      "B.Tech in Civil Engineering",
      ["Structural Design", "BIM", "Project Scheduling"],
      "Assistant Site / Design Engineer",
      "Lead Structural Consultant",
      "Chief Infrastructure Officer"
    ),
    challenges: ["Frequent outdoor on-site work and managing complex worker safety standards"],
    faqs: [{ question: "Can civil engineers work in government?", answer: "Yes, civil engineers have huge opportunities in UPSC IES, State PWD, CPWD, and Railways." }]
  },

  // 7. Finance - Chartered Accountant (CA)
  {
    name: "Chartered Accountant",
    category: "Finance",
    description: "Audit financial statements, manage corporate taxation, execute financial strategy, and ensure legal fiscal compliance.",
    simpleOverview: "Chartered Accountants are the master financial guardians of companies, ensuring accounts are accurate, taxes are optimized, and funds are secure.",
    requiredAptitude: { Numerical: 95, Logical: 85, Verbal: 70, Spatial: 40 },
    requiredInterests: ["Finance", "Business"],
    requiredSubjects: ["Accountancy", "Mathematics", "Economics", "Business Studies"],
    skills: ["Financial Auditing", "Corporate Taxation & GST", "Cost Accounting", "Corporate Law", "Financial Forecasting"],
    educationRoutes: [
      "Class 12 (Commerce/Science) -> CA Foundation -> CA Intermediate + 2-3 Years Articleship -> CA Final -> Chartered Accountant",
      "Graduation (B.Com >= 55%) -> Direct Entry to CA Intermediate"
    ],
    alternativeRoutes: ["ACCA (Global Chartered Accountancy)", "CPA (Certified Public Accountant)", "CMA (Cost & Management Accountant)"],
    workAreas: ["Big 4 Accounting Firms (Deloitte, PwC, EY, KPMG)", "Banking & Wealth Management", "Corporate CFO Office", "Private Tax Practice"],
    careerGrowth: "One of the most prestigious, respected, and highly compensated professions in commerce.",
    growthStages: ["Articled Assistant", "Associate Chartered Accountant", "Audit Manager", "Partner in Accounting Firm / Chief Financial Officer (CFO)"],
    roadmap: ["Score high in Class 12 Commerce", "Clear CA Foundation", "Clear CA Inter & complete Articleship", "Clear CA Final and obtain ICAI membership"],
    structuredRoadmap: standardRoadmap(
      "Chartered Accountancy & Audit",
      ["Accountancy", "Economics", "Business Studies", "Mathematics"],
      "ICAI CA Qualification (+ optional B.Com)",
      ["Corporate Tax", "Statutory Audit", "Financial Reporting (Ind AS)"],
      "Senior Audit Associate",
      "Taxation / Audit Manager",
      "Partner / Chief Financial Officer"
    ),
    challenges: ["Extremely challenging exam passing rate requiring intense discipline and resilience"],
    faqs: [{ question: "Can a science student do CA?", answer: "Yes, students from any stream in Class 12 can register for the CA Foundation exam." }]
  },

  // 8. Finance - Financial Analyst
  {
    name: "Financial Analyst",
    category: "Finance",
    description: "Evaluate investment opportunities, build financial models, assess stock markets, and guide corporate investment portfolios.",
    simpleOverview: "Financial Analysts study money, markets, and company trends to guide where businesses and investors should put their cash for the highest returns.",
    requiredAptitude: { Numerical: 90, Logical: 85, Verbal: 75, Spatial: 45 },
    requiredInterests: ["Finance", "Business", "Research"],
    requiredSubjects: ["Mathematics", "Economics", "Accountancy"],
    skills: ["Financial Modeling (Excel)", "Valuation", "Market Research", "Risk Analysis", "Bloomberg Terminal"],
    educationRoutes: [
      "Class 11-12 -> B.Com / BBA (Finance) / B.A. Economics -> CFA (Chartered Financial Analyst) -> Equity Analyst",
      "B.Tech -> MBA in Finance -> Investment Banker"
    ],
    alternativeRoutes: ["Online Equity Research certifications + Financial Modeling portfolio"],
    workAreas: ["Investment Banks (Goldman Sachs, Morgan Stanley)", "Mutual Funds & Hedge Funds", "Equity Research Desks", "Venture Capital"],
    careerGrowth: "Rapid upward mobility with exceptional bonuses in high-finance institutions.",
    growthStages: ["Junior Research Analyst", "Equity Research Associate", "Portfolio Manager", "Director of Investments", "Chief Investment Officer (CIO)"],
    roadmap: ["Master Economics & Math", "Earn B.Com / BBA in Finance", "Clear CFA Level 1 & 2", "Join investment firm as analyst"],
    structuredRoadmap: standardRoadmap(
      "Investment Analysis & High Finance",
      ["Economics", "Mathematics", "Accountancy", "Statistics"],
      "B.Com/BBA Finance / B.A. Economics (+ CFA)",
      ["DCF Valuation", "Portfolio Theory", "Securities Analysis"],
      "Junior Equity Analyst",
      "Senior Investment Manager",
      "Fund Manager / Partner"
    ),
    challenges: ["Fast-paced market environments tied directly to fluctuating global economies"],
    faqs: [{ question: "Do I need CFA for finance?", answer: "CFA is globally recognized as the gold standard for equity research and investment analysis." }]
  },

  // 9. Design - UI/UX Designer
  {
    name: "UI/UX Designer",
    category: "Design",
    description: "Design intuitive, visually appealing, and seamless digital product experiences for web apps, mobile software, and games.",
    simpleOverview: "UI/UX Designers decide how mobile apps and websites look, feel, and flow so that using them feels smooth, simple, and delightful.",
    requiredAptitude: { Numerical: 40, Logical: 75, Verbal: 70, Spatial: 95 },
    requiredInterests: ["Design", "Creativity", "Technology"],
    requiredSubjects: ["Fine Arts", "Psychology", "Computer Science"],
    skills: ["Figma / Adobe XD", "User Research & Usability Testing", "Wireframing & Prototyping", "Design Systems", "Interaction Design"],
    educationRoutes: [
      "Class 11-12 (Any stream) -> UCEED / NID DAT Entrance -> B.Des in Interaction / Communication Design (4 Years) -> UI/UX Designer"
    ],
    alternativeRoutes: ["Comprehensive UX Bootcamp + building a strong Case Study portfolio on Behance/Dribbble"],
    workAreas: ["Tech Companies", "Product Design Studios", "FinTech Apps", "E-Commerce", "Freelance Consulting"],
    careerGrowth: "Explosive growth as every company requires top-notch digital interfaces.",
    growthStages: ["Junior UI/UX Designer", "Product Designer", "Senior UX Designer", "Lead Product Designer", "Head of Design / VP of User Experience"],
    roadmap: ["Learn visual design & typography basics", "Master Figma & prototyping", "Learn user psychology", "Publish 3 detailed case studies", "Apply for junior product design roles"],
    structuredRoadmap: standardRoadmap(
      "UI/UX & Digital Product Design",
      ["Design", "Fine Arts", "Psychology", "Computer Fundamentals"],
      "Bachelor of Design (B.Des) / BFA",
      ["Wireframing", "Interaction Design", "Usability Heuristics"],
      "Associate UI/UX Designer",
      "Lead Product Designer",
      "Chief Design Officer (CDO)"
    ),
    challenges: ["Iterating through multiple user testing cycles and balancing aesthetics with business metrics"],
    faqs: [{ question: "Do I need drawing skills?", answer: "No, UI/UX is about user empathy, layout clarity, and digital tools rather than classical painting." }]
  },

  // 10. Design - Graphic Designer
  {
    name: "Graphic Designer",
    category: "Design",
    description: "Create visual concepts using digital tools to communicate ideas that inspire, inform, and captivate consumers.",
    simpleOverview: "Graphic designers create stunning visual logos, branding, posters, advertising campaigns, and illustrations for brands and media.",
    requiredAptitude: { Numerical: 35, Logical: 65, Verbal: 70, Spatial: 95 },
    requiredInterests: ["Design", "Creativity", "Media"],
    requiredSubjects: ["Fine Arts", "Graphic Arts", "English"],
    skills: ["Adobe Photoshop & Illustrator", "Typography", "Branding & Identity", "Color Theory", "Motion Graphics"],
    educationRoutes: ["Class 12 (Any stream) -> BFA in Applied Arts (4 Years) or B.Des in Graphic Design"],
    alternativeRoutes: ["Self-taught graphic designer with strong Instagram/Behance portfolio and agency internships"],
    workAreas: ["Advertising Agencies", "Publishing Houses", "Brand Consultancies", "Gaming & Entertainment", "Freelance"],
    careerGrowth: "High demand across marketing, gaming, and digital brand storytelling.",
    growthStages: ["Junior Designer", "Graphic Designer", "Senior Visual Designer", "Art Director", "Creative Director"],
    roadmap: ["Learn Adobe Creative Cloud", "Study color theory and layouts", "Complete design degree or portfolio", "Work with clients"],
    structuredRoadmap: standardRoadmap(
      "Graphic Design & Visual Communication",
      ["Fine Arts", "Visual Arts", "English"],
      "Bachelor of Fine Arts (BFA) / B.Des",
      ["Vector Art", "Brand Identity", "Motion Graphics"],
      "Junior Graphic Designer",
      "Senior Art Director",
      "Executive Creative Director"
    ),
    challenges: ["Subjective client feedback and fast turnaround expectations"],
    faqs: [{ question: "Can I freelance?", answer: "Graphic design is one of the most popular and flexible freelance professions in the creative world." }]
  },

  // 11. Law - Lawyer (Corporate & Litigation)
  {
    name: "Lawyer",
    category: "Law",
    description: "Advise and represent individuals, corporations, and public bodies on legal matters, disputes, contracts, and constitutional rights.",
    simpleOverview: "Lawyers study laws and justice systems to advise clients, draft legal contracts, resolve disputes, and argue cases in court.",
    requiredAptitude: { Numerical: 50, Logical: 90, Verbal: 95, Spatial: 30 },
    requiredInterests: ["Law", "Social Services", "Communication"],
    requiredSubjects: ["Legal Studies", "Political Science", "History", "English"],
    skills: ["Legal Research & Case Analysis", "Persuasive Written & Oral Advocacy", "Negotiation", "Contract Drafting", "Critical Reasoning"],
    educationRoutes: [
      "Class 12 (Any stream) -> CLAT / AILET Entrance -> 5-Year Integrated BA LLB / BBA LLB -> Bar Council Enrollment -> Advocate"
    ],
    alternativeRoutes: ["Graduation in any stream -> 3-Year LLB -> All India Bar Examination (AIBE)"],
    workAreas: ["High Courts & Supreme Court", "Tier-1 Corporate Law Firms (Shardul Amarchand, CAM, Trilegal)", "In-House Corporate Legal Teams", "NGOs & Human Rights"],
    careerGrowth: "Continuous growth in prestige, earning potential, and leadership influence with courtroom and advisory experience.",
    growthStages: ["Junior Legal Associate", "Associate Advocate", "Senior Associate", "Partner in Law Firm / Designated Senior Advocate", "Managing Partner / Judge"],
    roadmap: ["Read constitutional and current affairs", "Prepare for CLAT entrance", "Participate in college moot courts and mock trials", "Intern with top advocates and law firms", "Clear AIBE"],
    structuredRoadmap: standardRoadmap(
      "Law & Jurisprudence",
      ["Legal Studies", "Political Science", "History", "English"],
      "BA LLB (Hons) / BBA LLB (Hons)",
      ["Constitutional Law", "Corporate Law", "Drafting & Mooting"],
      "Associate Legal Counsel",
      "Senior Partner / Litigation Counsel",
      "Managing Partner / Senior Advocate"
    ),
    challenges: ["Intense document reading, long research hours, and high-pressure courtroom argumentation"],
    faqs: [{ question: "Do I have to go to court?", answer: "Not necessarily; corporate lawyers focus on mergers, contracts, and company advisory without visiting courts." }]
  },

  // 12. Business - Entrepreneur
  {
    name: "Entrepreneur",
    category: "Business",
    description: "Identify market gaps, launch innovative startup ventures, assemble teams, and scale sustainable businesses.",
    simpleOverview: "Entrepreneurs are visionaries who turn ideas into real products and companies, creating jobs and solving problems.",
    requiredAptitude: { Numerical: 70, Logical: 80, Verbal: 85, Spatial: 55 },
    requiredInterests: ["Business", "Leadership", "Technology"],
    requiredSubjects: ["Business Studies", "Economics", "Mathematics"],
    skills: ["Strategic Vision", "Sales & Pitching", "Team Leadership", "Financial Literacy", "Risk Management & Resilience"],
    educationRoutes: [
      "Any Bachelor's Degree (B.Tech / BBA / B.Com) -> Practical Startup Experimentation -> (Optional) MBA",
      "Immediate venture creation supported by university startup incubators"
    ],
    alternativeRoutes: ["Building online digital products, bootstrapped agencies, or e-commerce businesses"],
    workAreas: ["Tech Startups", "E-Commerce", "Social Enterprises", "Manufacturing", "Service Franchises"],
    careerGrowth: "Limitless upside potential with substantial personal wealth creation and societal economic impact.",
    growthStages: ["Solo Founder / Bootstrapper", "Startup CEO (Seed Stage)", "Growth Stage CEO (Series A/B)", "Scale-Up Leader", "Serial Entrepreneur / Angel Investor"],
    roadmap: ["Learn problem validation & product design", "Build Minimum Viable Product (MVP)", "Acquire initial paying customers", "Scale team & raise capital"],
    structuredRoadmap: standardRoadmap(
      "Entrepreneurship & Venture Building",
      ["Business Studies", "Economics", "Computer Fundamentals"],
      "Bachelor's in Business / Engineering / Any discipline",
      ["Product Management", "Venture Finance", "Growth Marketing"],
      "Startup Founder (Early Stage)",
      "Growth Company CEO",
      "Serial Entrepreneur & Venture Investor"
    ),
    challenges: ["High uncertainty, financial volatility, and total accountability for business survival"],
    faqs: [{ question: "Do I need a degree to be an entrepreneur?", answer: "No degree is legally required; customer obsession, execution, and resilience are key." }]
  },

  // 13. Science - Research Scientist (Physics/Chemistry/Bio)
  {
    name: "Research Scientist",
    category: "Science",
    description: "Conduct cutting-edge scientific experiments, discover new natural phenomena, develop novel materials, and advance human knowledge.",
    simpleOverview: "Research scientists work in high-tech laboratories conducting experiments to discover cures, new energy sources, and secrets of the universe.",
    requiredAptitude: { Numerical: 90, Logical: 90, Verbal: 70, Spatial: 70 },
    requiredInterests: ["Science", "Research", "Technology"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
    skills: ["Experimental Design", "Data Analysis", "Scientific Writing", "Laboratory Techniques", "Hypothesis Testing"],
    educationRoutes: [
      "Class 11-12 (Science) -> B.Sc (Research) / BS-MS Dual Degree (IISc, IISER) -> Ph.D. in specialized science field -> Post-Doctoral Fellowship -> Scientist"
    ],
    alternativeRoutes: ["Industry R&D roles in pharmaceutical, semiconductor, or biotech firms with an M.Sc / M.Tech"],
    workAreas: ["National Labs (ISRO, DRDO, CSIR, BARC)", "Global University Laboratories", "Pharma & Biotech R&D", "Renewable Energy Research"],
    careerGrowth: "Prestigious scientific acclaim, patent ownership, and global academic opportunities.",
    growthStages: ["Research Scholar (Ph.D.)", "Post-Doctoral Fellow", "Junior Scientist (Scientist-C)", "Principal Scientist / Professor", "Director of Research Institute"],
    roadmap: ["Excel in Science subjects in school", "Crack KVPY / IAT / JEE to join premier research institutes (IISc/IISER)", "Publish academic research papers", "Earn Doctorate"],
    structuredRoadmap: standardRoadmap(
      "Fundamental & Applied Science Research",
      ["Physics", "Chemistry", "Mathematics", "Biology"],
      "BS-MS Dual Degree / Integrated M.Sc -> Ph.D.",
      ["Quantum Mechanics / Molecular Bio", "Advanced Instrumentation", "Data Modelling"],
      "Postdoctoral Research Associate",
      "Principal Research Scientist",
      "Laboratory Director / Scientific Advisor"
    ),
    challenges: ["Long research cycles and requirement for immense patience during unsuccessful trials"],
    faqs: [{ question: "Where do scientists work in India?", answer: "Institutions like ISRO, TIFR, IISc, DRDO, CSIR labs, and leading multinational R&D centers." }]
  },

  // 14. Media - Journalist / News Reporter
  {
    name: "Journalist",
    category: "Media",
    description: "Investigate news stories, interview leaders, write articles, and broadcast factual reports to keep citizens informed.",
    simpleOverview: "Journalists uncover the truth, investigate important events, interview people, and report news via TV, newspapers, podcasts, and digital channels.",
    requiredAptitude: { Numerical: 45, Logical: 80, Verbal: 95, Spatial: 40 },
    requiredInterests: ["Media", "Communication", "Social Services"],
    requiredSubjects: ["English", "Political Science", "History", "Sociology"],
    skills: ["Investigative Reporting", "News Writing & Editing", "Video & Audio Broadcasting", "Fact-Checking", "Interviewing"],
    educationRoutes: ["Class 12 (Any stream) -> BA in Journalism & Mass Communication (BJMC) -> Indian Institute of Mass Communication (IIMC) -> News Reporter"],
    alternativeRoutes: ["Degree in Political Science / English + building a digital news blog or multimedia YouTube channel"],
    workAreas: ["Television News Channels", "Digital Media Outlets (ThePrint, Quint, Wire)", "Newspapers & Magazines", "Investigative Podcasting"],
    careerGrowth: "Influential media career shaping public discourse and national awareness.",
    growthStages: ["Trainee Reporter", "Staff Journalist", "Senior Bureau Correspondent", "Executive Editor", "Editor-in-Chief"],
    roadmap: ["Write articles in school newsletters", "Pursue Journalism degree", "Intern with digital media houses", "Cover local ground reports"],
    structuredRoadmap: standardRoadmap(
      "Journalism & Mass Media",
      ["English", "Political Science", "History", "Sociology"],
      "BA in Journalism & Mass Communication",
      ["News Anchoring", "Investigative Techniques", "Digital Storytelling"],
      "Correspondent / Copy Editor",
      "Senior Special Correspondent",
      "Editor-in-Chief / Media Director"
    ),
    challenges: ["Strict publishing deadlines and reporting from volatile ground situations"],
    faqs: [{ question: "Is digital media replacing newspapers?", answer: "Yes, digital journalism, podcasts, and video news are booming at unprecedented rates." }]
  },

  // 15. Government - Civil Servant (IAS / IPS / IFS)
  {
    name: "Civil Servant (IAS/IPS)",
    category: "Government",
    description: "Administer districts, formulate public welfare policies, uphold law and order, and drive nationwide socio-economic development.",
    simpleOverview: "Civil Servants are top government officers who manage whole districts, enforce laws, run welfare schemes, and lead public policy.",
    requiredAptitude: { Numerical: 75, Logical: 90, Verbal: 90, Spatial: 60 },
    requiredInterests: ["Government", "Leadership", "Social Services"],
    requiredSubjects: ["History", "Geography", "Polity", "Economics", "Current Affairs"],
    skills: ["Public Administration", "Crisis Management", "Policy Formulation", "Leadership & Decision Making", "Integrity & Ethics"],
    educationRoutes: ["Graduation in ANY discipline (B.A., B.Sc., B.Tech, MBBS, etc.) -> UPSC Civil Services Examination (CSE) -> LBSNAA Training -> IAS Officer"],
    alternativeRoutes: ["State Public Service Commission (State PSC) exams for provincial administrative services"],
    workAreas: ["District Collectorates", "State Government Ministries", "Central Government Secretariats", "Diplomatic Missions Abroad (IFS)"],
    careerGrowth: "Unparalleled executive authority, vast public welfare impact, and highest governance rank.",
    growthStages: ["Sub-Divisional Magistrate (SDM)", "District Magistrate / Collector (DM)", "Divisional Commissioner", "Joint Secretary to Government", "Cabinet Secretary of India"],
    roadmap: ["Earn any recognized bachelor's degree", "Thoroughly study General Studies & Optional Subject", "Clear UPSC Prelims, Mains, and Personality Interview", "Undergo elite academy training"],
    structuredRoadmap: standardRoadmap(
      "Public Administration & Civil Services",
      ["History", "Political Science", "Geography", "Economics"],
      "Bachelor's Degree (Any discipline) + UPSC CSE",
      ["Public Policy", "Administrative Law", "Governance Ethics"],
      "Assistant Collector / Sub-Divisional Officer",
      "District Magistrate / Superintendent of Police",
      "Secretary to the Government of India"
    ),
    challenges: ["Extremely competitive three-stage exam with extensive nationwide syllabus"],
    faqs: [{ question: "Which degree is best for UPSC?", answer: "Any degree qualifies; humanities subjects often overlap closely with the GS exam syllabus." }]
  }
];

// Add 15 more diverse careers to reach 30
const additionalCareers = [
  { name: "Cybersecurity Specialist", category: "Technology", reqApt: { Numerical: 80, Logical: 90, Verbal: 65, Spatial: 65 }, interest: "Technology", skills: ["Ethical Hacking", "Cryptography", "Network Defense"], sub: ["Computer Science", "Math"] },
  { name: "AI/ML Engineer", category: "Technology", reqApt: { Numerical: 90, Logical: 90, Verbal: 60, Spatial: 60 }, interest: "Technology", skills: ["Deep Learning", "TensorFlow/PyTorch", "Python", "Algorithms"], sub: ["Math", "Physics", "Computer Science"] },
  { name: "Cloud Solutions Architect", category: "Technology", reqApt: { Numerical: 75, Logical: 85, Verbal: 70, Spatial: 70 }, interest: "Technology", skills: ["AWS/Azure", "DevOps", "Microservices Architecture"], sub: ["Computer Science", "Math"] },
  { name: "Nurse Practitioner", category: "Healthcare", reqApt: { Numerical: 65, Logical: 70, Verbal: 80, Spatial: 65 }, interest: "Healthcare", skills: ["Patient Care", "Emergency Triage", "Clinical Procedures"], sub: ["Biology", "Chemistry"] },
  { name: "Biomedical Engineer", category: "Healthcare", reqApt: { Numerical: 80, Logical: 85, Verbal: 60, Spatial: 85 }, interest: "Healthcare", skills: ["Medical Device Design", "Bio-Mechanics", "Sensors"], sub: ["Biology", "Physics", "Math"] },
  { name: "Architect", category: "Design", reqApt: { Numerical: 75, Logical: 80, Verbal: 65, Spatial: 95 }, interest: "Design", skills: ["Building Design", "AutoCAD/BIM", "Structural Planning"], sub: ["Math", "Fine Arts", "Physics"] },
  { name: "Product Manager", category: "Business", reqApt: { Numerical: 75, Logical: 85, Verbal: 85, Spatial: 60 }, interest: "Business", skills: ["Agile Roadmap", "User Empathy", "Data Analytics", "Cross-Team Leadership"], sub: ["Economics", "Computer Science"] },
  { name: "Investment Banker", category: "Finance", reqApt: { Numerical: 95, Logical: 85, Verbal: 80, Spatial: 40 }, interest: "Finance", skills: ["Mergers & Acquisitions", "LBO Valuation", "Pitchbooks"], sub: ["Accountancy", "Economics", "Math"] },
  { name: "Psychologist (Clinical)", category: "Social Services", reqApt: { Numerical: 50, Logical: 80, Verbal: 90, Spatial: 45 }, interest: "Social Services", skills: ["Psychotherapy", "CBT", "Behavioral Diagnosis"], sub: ["Psychology", "Sociology", "Biology"] },
  { name: "Teacher / Academic Educator", category: "Social Services", reqApt: { Numerical: 60, Logical: 75, Verbal: 90, Spatial: 50 }, interest: "Social Services", skills: ["Pedagogy", "Classroom Engagement", "Curriculum Design"], sub: ["Specialized Subject", "English"] },
  { name: "Environmental Scientist", category: "Science", reqApt: { Numerical: 75, Logical: 80, Verbal: 70, Spatial: 70 }, interest: "Science", skills: ["GIS Mapping", "Pollution Analytics", "Ecology Modeling"], sub: ["Biology", "Chemistry", "Geography"] },
  { name: "Fashion Designer", category: "Arts", reqApt: { Numerical: 40, Logical: 65, Verbal: 65, Spatial: 95 }, interest: "Creativity", skills: ["Textile Design", "Garment Construction", "Trend Forecasting"], sub: ["Fine Arts", "History"] },
  { name: "Animation & VFX Artist", category: "Arts", reqApt: { Numerical: 45, Logical: 70, Verbal: 60, Spatial: 95 }, interest: "Creativity", skills: ["3D Maya/Blender", "Character Rigging", "Compositing"], sub: ["Computer Science", "Fine Arts"] },
  { name: "Aerospace Engineer", category: "Engineering", reqApt: { Numerical: 95, Logical: 90, Verbal: 60, Spatial: 90 }, interest: "Engineering", skills: ["Aerodynamics", "Propulsion Systems", "Avionics"], sub: ["Physics", "Mathematics"] },
  { name: "Corporate Legal Advisor", category: "Law", reqApt: { Numerical: 60, Logical: 85, Verbal: 95, Spatial: 40 }, interest: "Law", skills: ["Contract Drafting", "M&A Diligence", "Compliance"], sub: ["Legal Studies", "Political Science"] }
];

additionalCareers.forEach((ac, idx) => {
  const num = idx + 16;
  careersData.push({
    name: ac.name,
    category: ac.category,
    description: `Specialized professional practice in ${ac.name} within the ${ac.category} sector.`,
    simpleOverview: `${ac.name}s apply specialized skills to solve important challenges in the ${ac.category.toLowerCase()} field.`,
    requiredAptitude: ac.reqApt,
    requiredInterests: [ac.interest, "Science", "Technology"],
    requiredSubjects: ac.sub,
    skills: ac.skills,
    educationRoutes: [
      `Class 12 (${ac.sub.join('/')}) -> Bachelor's Degree in ${ac.name} -> Professional Certification -> Practitioner`
    ],
    alternativeRoutes: [
      `Diploma or Accelerated Industry Certifications in ${ac.name}`
    ],
    workAreas: ["Private Industry", "Consulting", "Research Agencies", "Global Enterprises"],
    careerGrowth: "Strong continuous demand with global mobility and leadership avenues.",
    growthStages: ["Associate Trainee", `Junior ${ac.name}`, `Senior ${ac.name}`, "Principal Consultant", "Department Director"],
    roadmap: ["Build school foundations", "Pursue degree in specialized field", "Acquire portfolio & certs", "Start professional practice"],
    structuredRoadmap: standardRoadmap(
      ac.name,
      ac.sub,
      `Bachelor's Degree in ${ac.name} / Related Field`,
      ac.skills.slice(0, 2),
      `Junior ${ac.name}`,
      `Senior ${ac.name}`,
      `Head of ${ac.name} Division`
    ),
    challenges: ["Requires regular skill updates and domain mastery"],
    faqs: [{ question: `Is ${ac.name} a good career?`, answer: `Yes, it offers great opportunities when aligned with your aptitude and interests.` }]
  });
});

const importData = async () => {
  try {
    await Career.deleteMany({});
    await Career.insertMany(careersData);
    console.log(`Successfully imported ${careersData.length} enriched careers with structured roadmaps!`);
    process.exit(0);
  } catch (error) {
    console.error(`Error importing careers: ${error.message}`);
    process.exit(1);
  }
};

importData();

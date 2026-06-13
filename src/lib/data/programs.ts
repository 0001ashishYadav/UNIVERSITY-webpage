import { Program } from "@/types";

export const programsData: Program[] = [
  // Computer Science
  {
    slug: "bsc-cs",
    name: "B.Sc. (Hons) Computer Science",
    degreeType: "UG",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics (min 50% aggregate)",
    duration: "3 Years",
    fees: "₹15,000 / Semester",
    seats: 60,
    highlights: ["Software Engineering", "Data Structures", "Database Management Systems", "Web Technology"],
    departmentSlug: "computer-science"
  },
  {
    slug: "msc-cs",
    name: "M.Sc. Computer Science",
    degreeType: "PG",
    eligibility: "B.Sc. (Hons) in Computer Science/Mathematics/Physics (min 50%)",
    duration: "2 Years",
    fees: "₹25,000 / Semester",
    seats: 40,
    highlights: ["Machine Learning", "Advanced Algorithms", "Cloud Computing", "Computer Networks & Security"],
    departmentSlug: "computer-science"
  },
  {
    slug: "mca",
    name: "Master of Computer Applications (MCA)",
    degreeType: "PG",
    eligibility: "Bachelor's degree with Mathematics at 10+2 level or graduation (min 50%)",
    duration: "2 Years",
    fees: "₹30,000 / Semester",
    seats: 60,
    highlights: ["Java & Python Development", "Mobile Applications", "AI & Neural Networks", "Software Testing"],
    departmentSlug: "computer-science"
  },
  {
    slug: "phd-cs",
    name: "Ph.D. Computer Science",
    degreeType: "PhD",
    eligibility: "M.Sc. CS / MCA / M.Tech in CSE with minimum 55% or equivalent grade",
    duration: "3-5 Years",
    fees: "₹8,000 / Year",
    seats: 12,
    highlights: ["Doctoral Seminars", "Thesis Research", "Information Retrieval", "Deep Learning Architectures"],
    departmentSlug: "computer-science"
  },
  // Physics
  {
    slug: "bsc-physics",
    name: "B.Sc. (Hons) Physics",
    degreeType: "UG",
    eligibility: "10+2 with PCM (min 50% aggregate)",
    duration: "3 Years",
    fees: "₹8,000 / Year",
    seats: 120,
    highlights: ["Classical Mechanics", "Electromagnetism", "Quantum Mechanics", "Statistical Physics"],
    departmentSlug: "physics"
  },
  {
    slug: "msc-physics",
    name: "M.Sc. Physics",
    degreeType: "PG",
    eligibility: "B.Sc. (Hons) Physics with min 50% marks in aggregate",
    duration: "2 Years",
    fees: "₹12,000 / Year",
    seats: 80,
    highlights: ["Solid State Physics", "Nuclear & Particle Physics", "Spectroscopy", "General Relativity"],
    departmentSlug: "physics"
  },
  {
    slug: "phd-physics",
    name: "Ph.D. Physics",
    degreeType: "PhD",
    eligibility: "M.Sc. Physics with min 55% aggregate",
    duration: "3-5 Years",
    fees: "₹8,000 / Year",
    seats: 25,
    highlights: ["Condensed Matter Theory", "Spectroscopy Research", "High Energy Physics", "Nano-materials"],
    departmentSlug: "physics"
  },
  // Chemistry
  {
    slug: "bsc-chemistry",
    name: "B.Sc. (Hons) Chemistry",
    degreeType: "UG",
    eligibility: "10+2 with Science subjects (min 50%)",
    duration: "3 Years",
    fees: "₹8,000 / Year",
    seats: 120,
    highlights: ["Inorganic Chemistry", "Organic Reaction Mechanics", "Physical Chemistry Labs", "Analytical Techniques"],
    departmentSlug: "chemistry"
  },
  {
    slug: "msc-chemistry",
    name: "M.Sc. Chemistry",
    degreeType: "PG",
    eligibility: "B.Sc. (Hons) Chemistry (min 50%)",
    duration: "2 Years",
    fees: "₹12,000 / Year",
    seats: 90,
    highlights: ["Bio-organic Chemistry", "Quantum Chemistry", "Spectrochemical Analysis", "Polymer Sciences"],
    departmentSlug: "chemistry"
  },
  {
    slug: "phd-chemistry",
    name: "Ph.D. Chemistry",
    degreeType: "PhD",
    eligibility: "M.Sc. Chemistry with min 55%",
    duration: "3-5 Years",
    fees: "₹8,000 / Year",
    seats: 30,
    highlights: ["Catalysis Research", "Green Chemistry", "Medicinal Chemistry", "Materials Electrochemistry"],
    departmentSlug: "chemistry"
  },
  // Medical
  {
    slug: "mbbs",
    name: "MBBS (Bachelor of Medicine & Surgery)",
    degreeType: "UG",
    eligibility: "10+2 PCB with NEET-UG qualification",
    duration: "5.5 Years",
    fees: "₹30,000 / Year",
    seats: 100,
    highlights: ["Human Anatomy", "Pathology & Microbiology", "Pharmacology", "Clinical Rotations & Internship"],
    departmentSlug: "medicine"
  },
  {
    slug: "md-medicine",
    name: "MD General Medicine",
    degreeType: "PG",
    eligibility: "MBBS degree recognized by NMC with NEET-PG qualification",
    duration: "3 Years",
    fees: "₹50,000 / Year",
    seats: 20,
    highlights: ["Cardiology", "Neurology", "Nephrology", "Critical Care Medicine", "Dissertation"],
    departmentSlug: "medicine"
  },
  {
    slug: "ms-surgery",
    name: "MS General Surgery",
    degreeType: "PG",
    eligibility: "MBBS degree recognized by NMC with NEET-PG qualification",
    duration: "3 Years",
    fees: "₹50,000 / Year",
    seats: 15,
    highlights: ["Trauma Surgery", "Plastic Surgery", "Pediatric Surgery", "Surgical Skills Labs"],
    departmentSlug: "medicine"
  },
  // Ayurveda
  {
    slug: "bams",
    name: "BAMS (Ayurvedacharya)",
    degreeType: "UG",
    eligibility: "10+2 PCB with NEET-UG qualification",
    duration: "5.5 Years",
    fees: "₹20,000 / Year",
    seats: 75,
    highlights: ["Sanskrit", "Kriya Sharir (Physiology)", "Dravyaguna (Pharmacology)", "Kayachikitsa (Internal Medicine)"],
    departmentSlug: "ayurveda"
  },
  {
    slug: "md-ayurveda",
    name: "MD Ayurveda (Kayachikitsa)",
    degreeType: "PG",
    eligibility: "BAMS degree with AIAPGET qualification",
    duration: "3 Years",
    fees: "₹35,000 / Year",
    seats: 10,
    highlights: ["Panchakarma Therapies", "Advanced Clinical Diagnostics", "Rasayana & Vajikarana", "Ayurvedic Toxicology"],
    departmentSlug: "ayurveda"
  },
  // IIT-BHU CSE
  {
    slug: "btech-cse",
    name: "B.Tech. Computer Science & Engineering",
    degreeType: "UG",
    eligibility: "10+2 with PCM through JEE Advanced ranking",
    duration: "4 Years",
    fees: "₹1,00,000 / Semester",
    seats: 120,
    highlights: ["Data Structures & Algorithms", "Operating Systems", "Artificial Intelligence", "Distributed Systems", "B.Tech Project"],
    departmentSlug: "computer-science-engineering"
  },
  {
    slug: "mtech-cse",
    name: "M.Tech. Computer Science & Engineering",
    degreeType: "PG",
    eligibility: "B.Tech/BE in CSE/IT through GATE examination",
    duration: "2 Years",
    fees: "₹45,000 / Semester",
    seats: 40,
    highlights: ["Big Data Analytics", "Cryptography", "Internet of Things", "Graduate Seminar & Thesis"],
    departmentSlug: "computer-science-engineering"
  },
  {
    slug: "phd-cse",
    name: "Ph.D. Computer Science & Engineering",
    degreeType: "PhD",
    eligibility: "M.Tech. in CSE/related fields with gate/NET qualification",
    duration: "3-5 Years",
    fees: "₹12,000 / Year",
    seats: 15,
    highlights: ["Advanced Research Methodologies", "Cyber Security Systems", "Quantum Computing Models"],
    departmentSlug: "computer-science-engineering"
  },
  // IIT-BHU ECE
  {
    slug: "btech-ece",
    name: "B.Tech. Electronics Engineering",
    degreeType: "UG",
    eligibility: "10+2 with PCM through JEE Advanced ranking",
    duration: "4 Years",
    fees: "₹1,00,000 / Semester",
    seats: 100,
    highlights: ["Network Synthesis", "Analog & Digital Communication", "VLSI Design", "Microprocessors"],
    departmentSlug: "electronics-engineering"
  },
  {
    slug: "mtech-ece",
    name: "M.Tech. Electronics Engineering",
    degreeType: "PG",
    eligibility: "B.Tech/BE in ECE through GATE examination",
    duration: "2 Years",
    fees: "₹45,000 / Semester",
    seats: 35,
    highlights: ["Digital Signal Processing", "Optical Fiber Systems", "RF & Microwave Engineering"],
    departmentSlug: "electronics-engineering"
  },
  // Law
  {
    slug: "llb",
    name: "LL.B. (Bachelor of Laws)",
    degreeType: "UG",
    eligibility: "Graduation in any stream with min 50% marks (through BHU UET/CUET)",
    duration: "3 Years",
    fees: "₹10,000 / Year",
    seats: 300,
    highlights: ["Constitutional Law", "Law of Contracts", "Criminal Jurisprudence", "Moot Court Trainings"],
    departmentSlug: "law"
  },
  {
    slug: "ba-llb",
    name: "B.A. LL.B. (Hons)",
    degreeType: "UG",
    eligibility: "10+2 in any stream (min 50% aggregate) through CUET",
    duration: "5 Years",
    fees: "₹60,000 / Year",
    seats: 120,
    highlights: ["Political Science & Sociology", "International Law", "Intellectual Property Rights", "Corporate Law", "Internships"],
    departmentSlug: "law"
  },
  {
    slug: "llm",
    name: "LL.M. (Master of Laws)",
    degreeType: "PG",
    eligibility: "LL.B. or B.A. LL.B. with minimum 55% marks (through CUET)",
    duration: "2 Years",
    fees: "₹15,000 / Year",
    seats: 60,
    highlights: ["Legal Research Methodology", "Administrative Law", "Human Rights & Humanitarian Law"],
    departmentSlug: "law"
  },
  {
    slug: "phd-law",
    name: "Ph.D. in Law",
    degreeType: "PhD",
    eligibility: "LL.M. degree with min 55% marks and research entrance test (RET)",
    duration: "3-5 Years",
    fees: "₹10,000 / Year",
    seats: 8,
    highlights: ["Constitutional Philosophy", "Environmental Jurisprudence", "Comparative Judicial Systems"],
    departmentSlug: "law"
  },
  // Management
  {
    slug: "mba",
    name: "MBA (General)",
    degreeType: "PG",
    eligibility: "Bachelor's degree in any discipline with CAT scores and interview",
    duration: "2 Years",
    fees: "₹48,000 / Semester",
    seats: 120,
    highlights: ["Financial Management", "Marketing Strategy", "Organizational Behavior", "Summer Training Project"],
    departmentSlug: "management-studies"
  },
  {
    slug: "mba-ib",
    name: "MBA International Business",
    degreeType: "PG",
    eligibility: "Bachelor's degree with CAT scores and group discussion",
    duration: "2 Years",
    fees: "₹48,000 / Semester",
    seats: 60,
    highlights: ["Global Logistics", "Export Import Management", "Foreign Exchange Management", "Global Marketing"],
    departmentSlug: "management-studies"
  },
  {
    slug: "phd-mgmt",
    name: "Ph.D. Management Studies",
    degreeType: "PhD",
    eligibility: "MBA/M.Com with min 55% and RET score",
    duration: "3-5 Years",
    fees: "₹12,000 / Year",
    seats: 10,
    highlights: ["Quantitative Research Methods", "Finance Research Seminars", "Corporate Governance Literature"],
    departmentSlug: "management-studies"
  },
  // Agriculture
  {
    slug: "bsc-agri",
    name: "B.Sc. (Hons) Agriculture",
    degreeType: "UG",
    eligibility: "10+2 with PCM/PCB/Agriculture (min 50%) through CUET",
    duration: "4 Years",
    fees: "₹12,000 / Year",
    seats: 150,
    highlights: ["Agricultural Meteorology", "Genetics & Plant Breeding", "Horticulture", "RAWE (Rural Work Experience)"],
    departmentSlug: "agronomy"
  },
  {
    slug: "msc-agronomy",
    name: "M.Sc. Agronomy",
    degreeType: "PG",
    eligibility: "B.Sc. Agriculture (Hons) with min 55% marks (through CUET)",
    duration: "2 Years",
    fees: "₹18,000 / Year",
    seats: 30,
    highlights: ["Weed Management", "Cropping Systems", "Dryland Farming", "Soil fertility & Nutrient management"],
    departmentSlug: "agronomy"
  },
  // Humanities/Arts
  {
    slug: "ba-english",
    name: "B.A. (Hons) English",
    degreeType: "UG",
    eligibility: "10+2 in any stream (min 50% marks) through CUET",
    duration: "3 Years",
    fees: "₹5,000 / Year",
    seats: 180,
    highlights: ["History of English Literature", "Shakespearean Drama", "Victorian Poetry", "Indian Writing in English"],
    departmentSlug: "english"
  },
  {
    slug: "ma-english",
    name: "M.A. English",
    degreeType: "PG",
    eligibility: "B.A. with English as a subject (min 50% marks) through CUET",
    duration: "2 Years",
    fees: "₹8,000 / Year",
    seats: 120,
    highlights: ["Literary Theory & Criticism", "Postcolonial Literature", "American Literature", "Cultural Studies"],
    departmentSlug: "english"
  },
  {
    slug: "ba-history",
    name: "B.A. (Hons) History",
    degreeType: "UG",
    eligibility: "10+2 in any stream through CUET",
    duration: "3 Years",
    fees: "₹5,000 / Year",
    seats: 200,
    highlights: ["Ancient Indian Culture", "Medieval World", "Modern Indian National Movement", "History of Europe"],
    departmentSlug: "history"
  },
  {
    slug: "ma-history",
    name: "M.A. History",
    degreeType: "PG",
    eligibility: "B.A. with History (min 50% marks)",
    duration: "2 Years",
    fees: "₹8,000 / Year",
    seats: 100,
    highlights: ["Historiography", "Socio-Economic History of India", "Rise of Modern West", "Archaeology Methods"],
    departmentSlug: "history"
  },
  // Mathematics Science
  {
    slug: "bsc-maths",
    name: "B.Sc. (Hons) Mathematics",
    degreeType: "UG",
    eligibility: "10+2 with PCM (min 50%) through CUET",
    duration: "3 Years",
    fees: "₹8,000 / Year",
    seats: 150,
    highlights: ["Calculus & Analysis", "Linear Algebra", "Differential Equations", "Numerical Analysis"],
    departmentSlug: "mathematics"
  },
  {
    slug: "msc-maths",
    name: "M.Sc. Mathematics",
    degreeType: "PG",
    eligibility: "B.Sc. (Hons) Mathematics (min 50%)",
    duration: "2 Years",
    fees: "₹12,000 / Year",
    seats: 100,
    highlights: ["Abstract Algebra", "Real & Complex Analysis", "Topology", "Fluid Mechanics"],
    departmentSlug: "mathematics"
  },
  // Zoology Science
  {
    slug: "bsc-zoology",
    name: "B.Sc. (Hons) Zoology",
    degreeType: "UG",
    eligibility: "10+2 with PCB (min 50%)",
    duration: "3 Years",
    fees: "₹8,000 / Year",
    seats: 100,
    highlights: ["Animal Diversity", "Cell Biology & Genetics", "Animal Physiology", "Ecology & Evolution"],
    departmentSlug: "zoology"
  },
  {
    slug: "msc-zoology",
    name: "M.Sc. Zoology",
    degreeType: "PG",
    eligibility: "B.Sc. (Hons) Zoology (min 50%)",
    duration: "2 Years",
    fees: "₹12,000 / Year",
    seats: 60,
    highlights: ["Molecular Genetics", "Endocrinology", "Immunology & Virology", "Neurobiology"],
    departmentSlug: "zoology"
  },
  // Commerce
  {
    slug: "bcom",
    name: "B.Com. (Hons)",
    degreeType: "UG",
    eligibility: "10+2 in Commerce/Science with Math (min 50%)",
    duration: "3 Years",
    fees: "₹10,000 / Year",
    seats: 250,
    highlights: ["Financial Accounting", "Business Law", "Auditing", "Direct Taxes & GST"],
    departmentSlug: "commerce"
  },
  {
    slug: "mcom",
    name: "M.Com.",
    degreeType: "PG",
    eligibility: "B.Com (Hons) degree with min 50%",
    duration: "2 Years",
    fees: "₹15,000 / Year",
    seats: 120,
    highlights: ["Managerial Economics", "Strategic Financial Management", "International Accounting", "Corporate Taxation"],
    departmentSlug: "commerce"
  }
];

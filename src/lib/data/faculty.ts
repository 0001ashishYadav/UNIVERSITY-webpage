import { Faculty } from "@/types";

export const facultyData: Faculty[] = [
  {
    slug: "s-k-prasad",
    name: "Prof. S. K. Prasad",
    designation: "Professor & Dean",
    departmentSlug: "computer-science",
    researchInterests: ["Parallel Processing", "Database Systems", "Big Data Analytics"],
    publicationsCount: 84,
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
    email: "skprasad.cs@bhu.ac.in",
    office: "Room 102, CS Building",
    phone: "+91-542-2368558 ext 102",
    education: ["Ph.D. in Computer Science, IIT Kharagpur", "M.Tech in CSE, IISc Bangalore", "B.Tech in EE, BHU"],
    recentPublications: [
      "Optimizing Parallel Query Execution in Distributed Databases, Journal of Supercomputing, 2025",
      "Scalable Big Data Frameworks for Smart City Traffic Modeling, IEEE Transactions on ITS, 2024"
    ]
  },
  {
    slug: "r-n-singh",
    name: "Prof. R. N. Singh",
    designation: "Professor & Dean",
    departmentSlug: "physics",
    researchInterests: ["Condensed Matter Physics", "Superconductivity", "Nanotechnology"],
    publicationsCount: 112,
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
    email: "rnsingh.phys@bhu.ac.in",
    office: "Dean's Office, Physics Block",
    phone: "+91-542-2368558 ext 201",
    education: ["Ph.D. in Physics, BHU", "M.Sc. in Physics, Allahabad University"],
    recentPublications: [
      "High-Tc Superconductivity in Fe-based Chalcogenides, Physical Review B, 2025",
      "Synthesis and Characterization of Novel Graphene Nanostructures, Nanoscale, 2024"
    ]
  },
  {
    slug: "meena-devi",
    name: "Prof. Meena Devi",
    designation: "Professor & Dean",
    departmentSlug: "chemistry",
    researchInterests: ["Organic Synthesis", "Green Catalysis", "Medicinal Chemistry"],
    publicationsCount: 95,
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    email: "meenadevi.chem@bhu.ac.in",
    office: "Room 205, Old Chemistry Wing",
    phone: "+91-542-2368558 ext 305",
    education: ["Ph.D. in Organic Chemistry, CSIR-NCL Pune", "M.Sc. in Chemistry, DU"],
    recentPublications: [
      "Metal-Free Catalysis for Carbon-Carbon Bond Formation, Green Chemistry, 2025",
      "Synthesizing Novel Anti-Tubercular Agents from Natural Alkaloids, Bioorg. Med. Chem., 2024"
    ]
  },
  {
    slug: "s-n-sankhwar",
    name: "Prof. S. N. Sankhwar",
    designation: "Director & Dean",
    departmentSlug: "medicine",
    researchInterests: ["Urology", "Renal Transplantation", "Clinical Research"],
    publicationsCount: 154,
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80",
    email: "director.ims@bhu.ac.in",
    office: "IMS Directorate, Sir Sunderlal Hospital",
    phone: "+91-542-2367568",
    education: ["M.Ch. in Urology, PGIMER Chandigarh", "MS in General Surgery, KGMU Lucknow", "MBBS, KGMU Lucknow"],
    recentPublications: [
      "Long-term Outcomes of Live Donor Renal Transplants, Indian Journal of Urology, 2025",
      "Management Protocols for Castration-Resistant Prostate Cancer, Lancet Oncology, 2024"
    ]
  },
  {
    slug: "anand-chaudhary",
    name: "Prof. Anand Chaudhary",
    designation: "Professor & Head",
    departmentSlug: "ayurveda",
    researchInterests: ["Rasa Shastra", "Bhasma Standardization", "Pharmacovigilance in Ayurveda"],
    publicationsCount: 88,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    email: "anand.rasashastra@bhu.ac.in",
    office: "Room 12, Dept of Vikriti Vigyan",
    phone: "+91-542-2368558 ext 412",
    education: ["MD (Ay) in Rasa Shastra, BHU", "BAMS, Bihar University"],
    recentPublications: [
      "Safety Assessment of Lauha Bhasma in Wistar Rats, Journal of Ethnopharmacology, 2025",
      "Standardization Protocols for Ayurvedic Herbo-Mineral Formulations, JAIM, 2024"
    ]
  },
  {
    slug: "sanjay-kumar",
    name: "Prof. Sanjay Kumar",
    designation: "Professor & Head (IIT)",
    departmentSlug: "computer-science-engineering",
    researchInterests: ["Machine Learning", "Computer Vision", "Graph Neural Networks"],
    publicationsCount: 120,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    email: "skumar.cse@iitbhu.ac.in",
    office: "IIT-CSE Building, Flat 10",
    phone: "+91-542-2368112",
    education: ["Ph.D. in CS, IISc Bangalore", "M.Tech in CSE, IIT Kanpur", "B.Tech in CSE, IIT BHU"],
    recentPublications: [
      "Deep Graph Convolutional Networks for Image Annotation, IEEE Trans. Image Processing, 2025",
      "Self-Supervised Representation Learning on Dynamic Biological Networks, Bioinformatics, 2024"
    ]
  },
  {
    slug: "k-k-dey",
    name: "Prof. K. K. Dey",
    designation: "Professor & Head (IIT)",
    departmentSlug: "electronics-engineering",
    researchInterests: ["Antenna Design", "Microwave Communication", "Metamaterials"],
    publicationsCount: 98,
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
    email: "kkdey.ece@iitbhu.ac.in",
    office: "Room E-203, Electronics Wing",
    phone: "+91-542-2368113",
    education: ["Ph.D. in Electronics, IIT Delhi", "M.Tech in Microwave Electronics, DU"],
    recentPublications: [
      "Ultra-wideband Metamaterial Absorber for radar stealth, IEEE Antennas & Wireless Letters, 2025",
      "Design of Conformal MIMO Antennas for 5G Base Stations, International Journal of RF/Microwave, 2024"
    ]
  },
  {
    slug: "c-p-upadhyaya",
    name: "Prof. C. P. Upadhyaya",
    designation: "Professor & Dean",
    departmentSlug: "law",
    researchInterests: ["Constitutional Law", "Administrative Jurisprudence", "Human Rights"],
    publicationsCount: 62,
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
    email: "cpupadhyaya.law@bhu.ac.in",
    office: "Law School Secretariat",
    phone: "+91-542-2368558 ext 501",
    education: ["LL.D., BHU", "LL.M., Delhi University", "LL.B., BHU"],
    recentPublications: [
      "Expanding Horizons of Article 21 in Digital Era, Journal of Indian Law Institute, 2025",
      "Judicial Activism vs. Judicial Restraint: A Constitutional Balance, Supreme Court Cases, 2024"
    ]
  },
  {
    slug: "h-p-mathur",
    name: "Prof. H. P. Mathur",
    designation: "Professor & Dean",
    departmentSlug: "management-studies",
    researchInterests: ["Corporate Finance", "Investment Banking", "Microfinance Systems"],
    publicationsCount: 79,
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=500&q=80",
    email: "hpmathur.fms@bhu.ac.in",
    office: "FMS Main Block, Room 4",
    phone: "+91-542-2369332",
    education: ["Ph.D. in Management, BHU", "MBA in Finance, FMS-BHU", "B.Com, BHU"],
    recentPublications: [
      "Financial Inclusion and Digital Banking in Rural India, Vikalpa, 2025",
      "Impact of ESG Ratings on Corporate Debt Costs, Journal of Business Finance, 2024"
    ]
  },
  {
    slug: "a-p-singh",
    name: "Prof. A. P. Singh",
    designation: "Professor & Head",
    departmentSlug: "agronomy",
    researchInterests: ["Dryland Agronomy", "Sustainable Nutrient Management", "Organic Farming"],
    publicationsCount: 86,
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=500&q=80",
    email: "apsingh.agri@bhu.ac.in",
    office: "Agronomy Wing, IAS",
    phone: "+91-542-2368558 ext 611",
    education: ["Ph.D. in Agronomy, IARI New Delhi", "M.Sc. (Ag) in Agronomy, BHU"],
    recentPublications: [
      "Precision Nitrogen Management using Leaf Color Charts, Field Crops Research, 2025",
      "Evaluating Organic Cropping Systems in Eastern Indo-Gangetic Plains, Agricultural Systems, 2024"
    ]
  },
  // Arts, Commerce, Mathematics
  {
    slug: "anita-singh",
    name: "Prof. Anita Singh",
    designation: "Professor & Head",
    departmentSlug: "english",
    researchInterests: ["Feminist Theatre", "Gender Studies", "Modern Drama"],
    publicationsCount: 48,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    email: "anitasingh.eng@bhu.ac.in",
    office: "Room 15, Arts Faculty",
    phone: "+91-542-2368558 ext 715",
    education: ["Ph.D. in English, University of Kent", "M.A. in English, JNU"],
    recentPublications: [
      "Staging Resistance: Gender and Politics in Modern Indian Theatre, Theatre Journal, 2024",
      "Deconstructing Patriarchal Narratives in Colonial Indian English Fiction, Ariel, 2023"
    ]
  },
  {
    slug: "b-k-mishra",
    name: "Prof. B. K. Mishra",
    designation: "Professor & Head",
    departmentSlug: "history",
    researchInterests: ["Ancient Indian Epigraphy", "Numismatics", "Cultural Trade Routes"],
    publicationsCount: 65,
    photo: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&w=500&q=80",
    email: "bkmishra.hist@bhu.ac.in",
    office: "Room 8, Department of History",
    phone: "+91-542-2368558 ext 808",
    education: ["Ph.D. in Indology, BHU", "M.A. in History, Patna University"],
    recentPublications: [
      "Epigraphical Evidences of Trade Guilds in Kushana Period, Indian Historical Review, 2025",
      "Kashi as a Sacred Space: Historical Geography and Pilgrimage, Journal of Historical Geography, 2024"
    ]
  },
  {
    slug: "mukti-prasad",
    name: "Prof. Mukti Prasad",
    designation: "Professor & Head",
    departmentSlug: "mathematics",
    researchInterests: ["Functional Analysis", "Topology", "Operator Theory"],
    publicationsCount: 74,
    photo: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=500&q=80",
    email: "mprasad.maths@bhu.ac.in",
    office: "Room 312, Mathematics Block",
    phone: "+91-542-2368558 ext 912",
    education: ["Ph.D. in Mathematics, TIFR Mumbai", "M.Sc. in Mathematics, IISc Bangalore"],
    recentPublications: [
      "Boundedness of Singular Operators on Variable Exponent Spaces, Studia Mathematica, 2025",
      "Fixed Point Theorems in Multi-metric Spaces with Applications, Fixed Point Theory, 2024"
    ]
  },
  {
    slug: "j-k-roy",
    name: "Prof. J. K. Roy",
    designation: "Professor & Head",
    departmentSlug: "zoology",
    researchInterests: ["Developmental Genetics", "Drosophila Biology", "Cancer Genomics"],
    publicationsCount: 135,
    photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80",
    email: "jkroy.zoo@bhu.ac.in",
    office: "Genetics Lab, Zoology Dept",
    phone: "+91-542-2368122",
    education: ["Ph.D. in Zoology, IISc Bangalore", "M.Sc. in Zoology, BHU"],
    recentPublications: [
      "Role of Rab proteins in Drosophila Wing Development, Developmental Biology, 2025",
      "Genomic Profiling of Oral Squamous Cell Carcinoma in Eastern UP, Cancer Genetics, 2024"
    ]
  },
  {
    slug: "o-p-rai",
    name: "Prof. O. P. Rai",
    designation: "Professor & Head",
    departmentSlug: "commerce",
    researchInterests: ["Strategic Marketing", "Accounting Systems", "Corporate Ethics"],
    publicationsCount: 92,
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=80",
    email: "oprai.comm@bhu.ac.in",
    office: "Dean's Office, Commerce Wing",
    phone: "+91-542-2368558 ext 555",
    education: ["Ph.D. in Commerce, BHU", "M.Com, BHU", "MBA, Allahabad University"],
    recentPublications: [
      "Corporate Governance Practices in Public Sector Enterprises, Journal of Business Ethics, 2024",
      "Consumer Behavior and E-Commerce Adoption in Tier-II Indian Cities, Marketing Intelligence, 2023"
    ]
  },
  // Supporting Faculty
  {
    slug: "amit-sharma",
    name: "Dr. Amit Sharma",
    designation: "Associate Professor",
    departmentSlug: "computer-science",
    researchInterests: ["Artificial Intelligence", "Deep Learning", "Computer Vision"],
    publicationsCount: 42,
    photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=500&q=80",
    email: "asharma.cs@bhu.ac.in",
    office: "Room 108, CS Building",
    phone: "+91-542-2368558 ext 108",
    education: ["Ph.D. in Computer Science, IIT Delhi", "M.Tech in CSE, IIT Ropar"],
    recentPublications: [
      "Robust Object Detection in Low-Light Imagery, Pattern Recognition Letters, 2025",
      "Applying Vision Transformers for Weed Classification in Crops, Computers & Electronics in Agri, 2024"
    ]
  },
  {
    slug: "priya-mishra",
    name: "Dr. Priya Mishra",
    designation: "Assistant Professor",
    departmentSlug: "computer-science-engineering",
    researchInterests: ["Cryptography", "Blockchain Security", "Network Protocols"],
    publicationsCount: 28,
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
    email: "priya.cse@iitbhu.ac.in",
    office: "Room 214, IIT-CSE Building",
    phone: "+91-542-2368115",
    education: ["Ph.D. in CS, IIT Kharagpur", "B.Tech in CSE, NIT Allahabad"],
    recentPublications: [
      "Decentralized Identity Verification using Blockchain, IEEE Access, 2025",
      "A Lightweight Cryptographic Framework for Edge Devices in IoT, Journal of Cryptology, 2024"
    ]
  },
  {
    slug: "vijay-singh",
    name: "Dr. Vijay Singh",
    designation: "Associate Professor",
    departmentSlug: "physics",
    researchInterests: ["Laser Spectroscopy", "Plasma Physics", "Optics"],
    publicationsCount: 56,
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=500&q=80",
    email: "vsingh.phys@bhu.ac.in",
    office: "Spectroscopy Lab, Physics Block",
    phone: "+91-542-2368558 ext 210",
    education: ["Ph.D. in Physics, IIT Bombay", "M.Sc. in Physics, BHU"],
    recentPublications: [
      "LIBS Analysis of Soil Trace Elements in Indo-Gangetic Basin, Spectrochimica Acta B, 2025",
      "Diagnostics of Pulsed Laser Ablation Plasmas, Physics of Plasmas, 2024"
    ]
  },
  {
    slug: "rajesh-ranjan",
    name: "Dr. Rajesh Ranjan",
    designation: "Associate Professor",
    departmentSlug: "management-studies",
    researchInterests: ["Strategic Management", "Supply Chain Analytics", "Consumer Psychology"],
    publicationsCount: 38,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    email: "rranjan.fms@bhu.ac.in",
    office: "FMS Main Block, Room 14",
    phone: "+91-542-2369335",
    education: ["Ph.D. in Management, IIM Ahmedabad", "PGDM, IIM Lucknow"],
    recentPublications: [
      "Supply Chain Resilience in Post-Pandemic Retail, Int Journal of Logistics, 2025",
      "Understanding Nudge Strategies in Digital Retail Interfaces, Journal of Consumer Marketing, 2024"
    ]
  },
  {
    slug: "seema-dwivedi",
    name: "Dr. Seema Dwivedi",
    designation: "Associate Professor",
    departmentSlug: "law",
    researchInterests: ["Environmental Law", "Corporate Governance", "Alternative Dispute Resolution"],
    publicationsCount: 33,
    photo: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=500&q=80",
    email: "sdwivedi.law@bhu.ac.in",
    office: "Room 105, Law Faculty Block",
    phone: "+91-542-2368558 ext 510",
    education: ["Ph.D. in Environmental Law, BHU", "LL.M. in Corporate Law, JNU"],
    recentPublications: [
      "Corporate Environmental Liability: An Indian Comparative Analysis, Environmental Law Reporter, 2025",
      "Assessing Effectiveness of NGT in Solid Waste Management, IUP Journal of Law, 2024"
    ]
  },
  {
    slug: "m-k-gupta",
    name: "Dr. M. K. Gupta",
    designation: "Assistant Professor",
    departmentSlug: "agronomy",
    researchInterests: ["Soil Science", "Fertilizer Use Efficiency", "GIS in Agriculture"],
    publicationsCount: 22,
    photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=500&q=80",
    email: "mkgupta.agri@bhu.ac.in",
    office: "Room 3, Agriculture Chemistry Lab",
    phone: "+91-542-2368558 ext 605",
    education: ["Ph.D. in Soil Science, IARI New Delhi", "M.Sc in Soil Science, BHU"],
    recentPublications: [
      "Mapping Soil Salinity in Indo-Gangetic Region using Sentinel-2 Imagery, Geoderma, 2025",
      "Improving Phosphorus Uptake in Wheat under Saline Conditions, Soil & Tillage Research, 2024"
    ]
  }
];

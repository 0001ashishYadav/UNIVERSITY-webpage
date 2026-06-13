import { Department } from "@/types";

export const departmentsData: Department[] = [
  {
    slug: "computer-science",
    name: "Department of Computer Science",
    dean: "Prof. S. K. Prasad",
    facultyCount: 24,
    programSlugs: ["bsc-cs", "msc-cs", "mca", "phd-cs"],
    description: "The Department of Computer Science offers cutting-edge education in software development, algorithms, artificial intelligence, and computing systems, fostering academic excellence and industry-ready graduates.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    established: "1983"
  },
  {
    slug: "physics",
    name: "Department of Physics",
    dean: "Prof. R. N. Singh",
    facultyCount: 32,
    programSlugs: ["bsc-physics", "msc-physics", "phd-physics"],
    description: "One of the oldest departments in the university, carrying a rich legacy of research in condensed matter physics, nuclear physics, spectroscopy, and theoretical astrophysics.",
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
    established: "1916"
  },
  {
    slug: "chemistry",
    name: "Department of Chemistry",
    dean: "Prof. Meena Devi",
    facultyCount: 35,
    programSlugs: ["bsc-chemistry", "msc-chemistry", "phd-chemistry"],
    description: "A premier center for chemical sciences research in organic, inorganic, physical, and analytical chemistry, equipped with state-of-the-art analytical labs.",
    image: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=800&q=80",
    established: "1916"
  },
  {
    slug: "medicine",
    name: "Department of Medicine (IMS)",
    dean: "Prof. S. N. Sankhwar",
    facultyCount: 65,
    programSlugs: ["mbbs", "md-medicine", "ms-surgery"],
    description: "Part of the Institute of Medical Sciences, this department provides outstanding clinical education and tertiary healthcare services to millions in North-Central India.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    established: "1960"
  },
  {
    slug: "ayurveda",
    name: "Department of Vikriti Vigyan & Ayurveda",
    dean: "Prof. Anand Chaudhary",
    facultyCount: 28,
    programSlugs: ["bams", "md-ayurveda"],
    description: "Pioneering the integration of ancient Ayurvedic wisdom with modern diagnostics, this department is a national leader in holistic medicine.",
    image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80",
    established: "1927"
  },
  {
    slug: "computer-science-engineering",
    name: "Department of Computer Science & Engineering (IIT-BHU)",
    dean: "Prof. Sanjay Kumar",
    facultyCount: 30,
    programSlugs: ["btech-cse", "mtech-cse", "phd-cse"],
    description: "Ranked among the top engineering divisions nationally, delivering world-class curriculum in cloud computing, cybersecurity, and data science.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    established: "1983"
  },
  {
    slug: "electronics-engineering",
    name: "Department of Electronics Engineering (IIT-BHU)",
    dean: "Prof. K. K. Dey",
    facultyCount: 28,
    programSlugs: ["btech-ece", "mtech-ece"],
    description: "Providing advanced pedagogy and experimental setups in microelectronics, VLSI design, wireless communication, and photonics.",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    established: "1971"
  },
  {
    slug: "law",
    name: "Faculty of Law",
    dean: "Prof. C. P. Upadhyaya",
    facultyCount: 22,
    programSlugs: ["llb", "ba-llb", "llm", "phd-law"],
    description: "Established to provide top-tier judicial education, generating notable jurists, judges, and legal practitioners across India.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    established: "1916"
  },
  {
    slug: "management-studies",
    name: "Institute of Management Studies",
    dean: "Prof. H. P. Mathur",
    facultyCount: 18,
    programSlugs: ["mba", "mba-ib", "phd-mgmt"],
    description: "A leading business school grooming corporate leaders, focusing on strategic management, international business, and social entrepreneurship.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    established: "1968"
  },
  {
    slug: "agronomy",
    name: "Department of Agronomy (IAS)",
    dean: "Prof. A. P. Singh",
    facultyCount: 20,
    programSlugs: ["bsc-agri", "msc-agronomy"],
    description: "Under the Institute of Agricultural Sciences, conducting advanced research in crop production, soil fertility, and sustainable farming systems.",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    established: "1931"
  },
  {
    slug: "english",
    name: "Department of English",
    dean: "Prof. Anita Singh",
    facultyCount: 16,
    programSlugs: ["ba-english", "ma-english"],
    description: "Promoting linguistic competence and deep literary engagement across classical, modern, post-colonial, and comparative literatures.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    established: "1916"
  },
  {
    slug: "history",
    name: "Department of History",
    dean: "Prof. B. K. Mishra",
    facultyCount: 19,
    programSlugs: ["ba-history", "ma-history"],
    description: "Focusing on Indology, ancient Indian history, culture, archaeology, and global history with rigorous archival investigation.",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    established: "1916"
  },
  {
    slug: "mathematics",
    name: "Department of Mathematics",
    dean: "Prof. Mukti Prasad",
    facultyCount: 26,
    programSlugs: ["bsc-maths", "msc-maths"],
    description: "Teaching pure and applied mathematics, supporting computational sciences, fluid dynamics, and statistical modeling.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    established: "1916"
  },
  {
    slug: "zoology",
    name: "Department of Zoology",
    dean: "Prof. J. K. Roy",
    facultyCount: 22,
    programSlugs: ["bsc-zoology", "msc-zoology"],
    description: "Engaged in pioneering research in molecular biology, genetics, endocrinology, and environmental toxicology.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
    established: "1921"
  },
  {
    slug: "commerce",
    name: "Department of Commerce",
    dean: "Prof. O. P. Rai",
    facultyCount: 21,
    programSlugs: ["bcom", "mcom"],
    description: "Fostering academic brilliance in financial accounting, auditing, taxation, business finance, and market analytics.",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
    established: "1940"
  }
];

import { ResearchCenter } from "@/types";

export const researchData: ResearchCenter[] = [
  {
    slug: "quantum-info-simulation",
    name: "Center for Quantum Information and Simulation",
    director: "Prof. Mukti Prasad",
    description: "Established in 2026 under the National Quantum Mission, this center is dedicated to researching quantum cryptography, quantum simulation, and developing algorithms that are resilient to quantum attacks.",
    team: ["Prof. Mukti Prasad", "Dr. Priya Mishra", "Prof. R. N. Singh", "Dr. Amit Sharma"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Quantum Simulation of Strongly Correlated Materials",
        authors: "M. Prasad, R. N. Singh",
        journal: "Physical Review Letters",
        year: 2025
      },
      {
        title: "Post-Quantum Cryptographic Protocols for Edge Computing",
        authors: "P. Mishra, M. Prasad",
        journal: "IEEE Transactions on Information Theory",
        year: 2026
      }
    ],
    fundedProjects: [
      {
        title: "Development of Quantum Cryptography Security Stacks",
        agency: "DST",
        amount: "₹15 Crore",
        duration: "5 Years",
        status: "Ongoing"
      }
    ]
  },
  {
    slug: "nano-materials-energy",
    name: "Advanced Centre for Nanomaterials & Energy Devices",
    director: "Prof. R. N. Singh",
    description: "Focussed on synthesizing nanomaterials, 2D graphene sheets, and designing solid-state lithium-ion battery cells, hydrogen fuel cells, and high-efficiency photovoltaic materials.",
    team: ["Prof. R. N. Singh", "Prof. Meena Devi", "Dr. Vijay Singh"],
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Graphene-Silicon Composite Anodes for High Capacity Li-ion Batteries",
        authors: "R. N. Singh, V. Singh",
        journal: "Advanced Energy Materials",
        year: 2024
      },
      {
        title: "Green Synthesis of ZnO Nanoparticles and Photocatalytic Testing",
        authors: "M. Devi, R. N. Singh",
        journal: "Journal of Hazardous Materials",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "Next-generation Lithium Sulphur Solid State Battery Development",
        agency: "ISRO",
        amount: "₹8 Crore",
        duration: "3 Years",
        status: "Ongoing"
      }
    ]
  },
  {
    slug: "molecular-medicine-genetics",
    name: "Centre for Genetic Disorders & Molecular Medicine",
    director: "Prof. J. K. Roy",
    description: "Focusing on molecular profiling of genetic disorders prevalent in Eastern Uttar Pradesh, including thalassemia, sickle cell anemia, and clinical genomics of oral squamous cancers.",
    team: ["Prof. J. K. Roy", "Prof. S. N. Sankhwar", "Dr. Vijay Singh"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Genetic Determinants of Beta-Thalassemia in Eastern India",
        authors: "J. K. Roy, S. N. Sankhwar",
        journal: "Journal of Medical Genetics",
        year: 2024
      },
      {
        title: "MicroRNA Profiling of Oral Squamous Cell Carcinomas",
        authors: "J. K. Roy, A. Sharma",
        journal: "Oncology Reports",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "Socio-Genetic Survey and Counseling for Thalassemia in Tribal Belts",
        agency: "ICMR",
        amount: "₹4.5 Crore",
        duration: "4 Years",
        status: "Ongoing"
      }
    ]
  },
  {
    slug: "ayurveda-integrated-diagnostics",
    name: "Interdisciplinary Centre for Ayurvedic Diagnostics",
    director: "Prof. Anand Chaudhary",
    description: "Pioneering the scientific validation of Ayurvedic herbs and formulations using modern pharmacological, histopathological, and clinical trial methodologies.",
    team: ["Prof. Anand Chaudhary", "Prof. S. N. Sankhwar", "Prof. Meena Devi"],
    image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Standardization of Ashwagandha (Withania somnifera) Extract Formulations",
        authors: "A. Chaudhary, M. Devi",
        journal: "Phytomedicine",
        year: 2024
      },
      {
        title: "Clinical Efficacy of Ayurvedic Panchakarma in Rheumatic Arthritis",
        authors: "A. Chaudhary, S. N. Sankhwar",
        journal: "Journal of Alternative and Complementary Medicine",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "AYUSH Centre of Excellence for Standardization of Bhasmas",
        agency: "Ministry of AYUSH",
        amount: "₹6.2 Crore",
        duration: "3 Years",
        status: "Completed"
      }
    ]
  },
  {
    slug: "clean-water-ecology",
    name: "Center for Water Resources Management & Clean Technology",
    director: "Prof. Meena Devi",
    description: "Engaged in ecological monitoring of the River Ganges basin, designing low-cost industrial effluent treatment technologies, and groundwater replenishment modeling.",
    team: ["Prof. Meena Devi", "Prof. A. P. Singh", "Dr. M. K. Gupta"],
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Heavy Metal Concentrations in Ganga Sediments at Varanasi",
        authors: "M. Devi, M. K. Gupta",
        journal: "Environmental Science and Pollution Research",
        year: 2024
      },
      {
        title: "Agricultural Runoff Management and Wetland Restoration",
        authors: "A. P. Singh, M. K. Gupta",
        journal: "Ecological Engineering",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "Namami Gange Project: Real-Time Water Quality Monitoring of Ganga Ghats",
        agency: "Ministry of Jal Shakti",
        amount: "₹11.4 Crore",
        duration: "5 Years",
        status: "Ongoing"
      }
    ]
  },
  {
    slug: "indology-ancient-manuscripts",
    name: "Center for Indology and Rare Manuscript Studies",
    director: "Prof. B. K. Mishra",
    description: "Focusing on preserving, digitalizing, and translating rare Sanskrit, Prakrit, and Pali manuscripts stored in BHU collections, shedding light on ancient science and philosophy.",
    team: ["Prof. B. K. Mishra", "Prof. Anita Singh"],
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Surgical Protocols in Sushruta Samhita: A Comparative Analysis",
        authors: "B. K. Mishra, A. Chaudhary",
        journal: "Indian Journal of History of Science",
        year: 2024
      },
      {
        title: "Digitizing and Parsing Medieval Sanskrit Treatises on Astronomy",
        authors: "B. K. Mishra, M. Prasad",
        journal: "Journal of Astronomical History and Heritage",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "National Manuscript Mission: Digitization and Translation of Kashi Collection",
        agency: "Ministry of Culture",
        amount: "₹3.8 Crore",
        duration: "3 Years",
        status: "Ongoing"
      }
    ]
  },
  {
    slug: "agricultural-biotech",
    name: "Center for Advanced Agricultural Biotechnology",
    director: "Prof. A. P. Singh",
    description: "Conducting genome editing on crop varieties to induce drought resistance, heat tolerance, and developing bio-fertilizers customized for eastern Indian soil.",
    team: ["Prof. A. P. Singh", "Dr. M. K. Gupta", "Prof. J. K. Roy"],
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "CRISPR/Cas9 Mediated Genome Editing in Rice for Drought Tolerance",
        authors: "A. P. Singh, J. K. Roy",
        journal: "Plant Biotechnology Journal",
        year: 2024
      },
      {
        title: "Evaluating Rhizobacteria Inoculants for Soil Health Improvement",
        authors: "M. K. Gupta, A. P. Singh",
        journal: "Soil Biology and Biochemistry",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "Climate Resilient Agriculture Development in Purvanchal Region",
        agency: "Ministry of Agriculture",
        amount: "₹9.5 Crore",
        duration: "4 Years",
        status: "Ongoing"
      }
    ]
  },
  {
    slug: "cyber-security-iit",
    name: "Center for Cybersecurity and Cryptographic Systems",
    director: "Prof. Sanjay Kumar",
    description: "IIT-BHU's core hub for developing secure network routing, blockchain-based supply chain networks, threat detection models using GNNs, and auditing government cybersecurity protocols.",
    team: ["Prof. Sanjay Kumar", "Dr. Priya Mishra", "Prof. S. K. Prasad"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    publications: [
      {
        title: "Graph Neural Networks for Intrusion Detection in Software Defined Networks",
        authors: "S. Kumar, A. Sharma",
        journal: "IEEE Transactions on Network & Service Management",
        year: 2024
      },
      {
        title: "Block-Secure: Decentralized Protocol for Smart Meter Auditing",
        authors: "P. Mishra, S. Kumar",
        journal: "IEEE Transactions on Smart Grid",
        year: 2025
      }
    ],
    fundedProjects: [
      {
        title: "Securing Critical Infrastructure Networks Against Ransomware Attack Vectors",
        agency: "DRDO",
        amount: "₹12 Crore",
        duration: "4 Years",
        status: "Ongoing"
      }
    ]
  }
];

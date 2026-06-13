import { PlacementData } from "@/types";

export const placementsData: PlacementData = {
  highestPackage: "₹1.68 Crore (International) / ₹64 Lakhs (Domestic)",
  averagePackage: "₹22.4 LPA (IIT-BHU) / ₹14.6 LPA (IMS/FMS) / ₹6.8 LPA (General)",
  recruitmentRate: "98%",
  yearWiseStats: [
    { year: "2021", placementRate: 91, averagePackage: 15.2, highestPackage: 84 },
    { year: "2022", placementRate: 94, averagePackage: 17.8, highestPackage: 110 },
    { year: "2023", placementRate: 93, averagePackage: 19.5, highestPackage: 120 },
    { year: "2024", placementRate: 96, averagePackage: 21.0, highestPackage: 144 },
    { year: "2025", placementRate: 98, averagePackage: 22.4, highestPackage: 168 }
  ],
  topRecruiters: [
    { name: "Google", logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "Microsoft", logo: "https://images.unsplash.com/photo-1625014020903-e329e58e4980?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "Goldman Sachs", logo: "https://images.unsplash.com/photo-1611095777215-9244a2eff72d?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "Deloitte", logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "TCS", logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "Infosys", logo: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "Amazon", logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=120&h=60&q=80" },
    { name: "Reliance Industries", logo: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=120&h=60&q=80" }
  ]
};
export const placementTestimonials = [
  {
    name: "Rohan Verma",
    batch: "B.Tech CSE (Batch 2025)",
    designation: "Software Engineer",
    company: "Google",
    quote: "The academic rigor and project-based learning at IIT-BHU prepared me to tackle complex data structure challenges during my interviews. I'm forever grateful to the placement cell.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Simran Kaur",
    batch: "MBA (Batch 2025)",
    designation: "Management Consultant",
    company: "Deloitte US-India",
    quote: "The case study challenges and mock GDs held at FMS-BHU gave me the confidence to present strategic business solutions effectively to recruiters.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

import { MetadataRoute } from "next";
import { departmentsData } from "@/lib/data/departments";
import { programsData } from "@/lib/data/programs";
import { facultyData } from "@/lib/data/faculty";
import { newsData } from "@/lib/data/news";
import { eventsData } from "@/lib/data/events";
import { researchData } from "@/lib/data/research";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bhu.ac.in";

  // Static routes
  const staticRoutes = [
    "",
    "/about",
    "/about/administration",
    "/academics",
    "/admissions",
    "/admissions/undergraduate",
    "/admissions/postgraduate",
    "/admissions/phd",
    "/research",
    "/faculty",
    "/library",
    "/hostel",
    "/placement",
    "/alumni",
    "/events",
    "/news",
    "/contact",
    "/examination",
    "/login"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic departments
  const deptRoutes = departmentsData.map((d) => ({
    url: `${baseUrl}/academics/departments/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic programs
  const progRoutes = programsData.map((p) => ({
    url: `${baseUrl}/academics/programs/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic faculty
  const facultyRoutes = facultyData.map((f) => ({
    url: `${baseUrl}/faculty/${f.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic research
  const researchRoutes = researchData.map((r) => ({
    url: `${baseUrl}/research/${r.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic news
  const newsRoutes = newsData.map((n) => ({
    url: `${baseUrl}/news/${n.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  // Dynamic events
  const eventRoutes = eventsData.map((e) => ({
    url: `${baseUrl}/events/${e.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...deptRoutes,
    ...progRoutes,
    ...facultyRoutes,
    ...researchRoutes,
    ...newsRoutes,
    ...eventRoutes
  ];
}

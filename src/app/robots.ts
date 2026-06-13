import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/student-portal",
          "/faculty-portal",
          "/login"
        ],
      },
    ],
    sitemap: "https://bhu.ac.in/sitemap.xml",
  };
}

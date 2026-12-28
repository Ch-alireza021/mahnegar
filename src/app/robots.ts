import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/calendar", "/log", "/history", "/stats", "/prediction", "/reminders", "/profile", "/settings", "/api"],
    },
    sitemap: "https://mahnegar.vercel.app/sitemap.xml",
  };
}

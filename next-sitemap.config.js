/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://buttnetworks.com",
  generateRobotsTxt: true,
  changefreq: "daily",
  priority: 0.8,
  autoLastmod: false,
  sitemapSize: 5000,
  generateIndexSitemap: true,

  additionalPaths: async (config) => [
    {
      loc: "https://buttnetworks.com/projects/resume-ai-website",
      changefreq: "monthly",
      priority: 0.7,
    },
    {
      loc: "https://buttnetworks.com/projects/valuemax-website",
      changefreq: "monthly",
      priority: 0.7,
    },
    {
      loc: "https://buttnetworks.com/projects/portfolio-website",
      changefreq: "monthly",
      priority: 0.7,
    },
    {
      loc: "https://buttnetworks.com/projects/fitpath-app",
      changefreq: "monthly",
      priority: 0.7,
    },
    {
      loc: "https://buttnetworks.com/projects/url-shortener-website",
      changefreq: "monthly",
      priority: 0.7,
    },
    {
      loc: "https://buttnetworks.com/projects/learncode-website",
      changefreq: "monthly",
      priority: 0.7,
    },
    {
      loc: "https://buttnetworks.com/projects/reelo-app",
      changefreq: "monthly",
      priority: 0.7,
    },
  ],

  transform: async (config, path) => ({
    loc: path,
    changefreq: path === "/hackathon" ? "daily" : config.changefreq,
    priority: path === "/hackathon" ? 1.0 : config.priority,
    lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
  }),

  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};

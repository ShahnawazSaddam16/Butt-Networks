import { projects } from "./projectsData";
import { SITE_URL } from "./config";

const shahnawazId = "https://shahnawaz.buttnetworks.com/#person";
const wahbId = "https://wahb.buttnetworks.com/#person";

const projectTypes = {
  "resume-ai-website": {
    type: "WebApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
  },
  "valuemax-website": { type: "WebSite" },
  "portfolio-website": { type: "WebSite" },
  "fitpath-app": {
    type: "MobileApplication",
    applicationCategory: "HealthApplication",
    operatingSystem: "Android, iOS",
  },
  "url-shortener-website": {
    type: "WebApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
  },
  "learncode-website": {
    type: "WebApplication",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web browser",
  },
  "reelo-app": {
    type: "MobileApplication",
    applicationCategory: "SocialNetworkingApplication",
    operatingSystem: "Android",
  },
  "speech-analyzer": {
    type: "MobileApplication",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Android, iOS",
  },
};

function projectPageUrl(project) {
  return `${SITE_URL}/projects/${project.slug}`;
}

function projectEntity(project, description) {
  const config = projectTypes[project.slug] ?? { type: "SoftwareApplication" };
  const creators =
    project.slug === "portfolio-website"
      ? [{ "@id": shahnawazId }, { "@id": wahbId }]
      : [{ "@id": shahnawazId }];

  return {
    "@type": config.type,
    "@id": `${projectPageUrl(project)}#project`,
    name: project.Heading,
    url: project.demoLink,
    mainEntityOfPage: projectPageUrl(project),
    description,
    image: `${SITE_URL}${project.gallery?.[0] || project.image}`,
    creator: creators,
    ...(config.applicationCategory && {
      applicationCategory: config.applicationCategory,
      operatingSystem: config.operatingSystem,
    }),
  };
}

export function createProjectJsonLd(project) {
  return {
    "@context": "https://schema.org",
    ...projectEntity(project, project.description),
  };
}

export const projectsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Projects",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": `${projectPageUrl(project)}#project` },
      })),
    },
    ...projects.map((project) => projectEntity(project, project.Text)),
  ],
};

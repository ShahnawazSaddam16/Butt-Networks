import { projects } from "../../../Data/projectsData";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  const canonical = `/projects/${project.slug}`;
  const image = project.gallery?.[0] || project.image;

  return {
    title: project.Heading,
    description: project.description,
    alternates: { canonical },
    openGraph: {
      title: project.Heading,
      description: project.description,
      url: canonical,
      siteName: "Butt Networks",
      type: "website",
      images: [{ url: image, alt: project.Heading }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.Heading,
      description: project.description,
      images: [image],
    },
  };
}

export default function ProjectLayout({ children }) {
  return children;
}

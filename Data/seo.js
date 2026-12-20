import { DEVPOST, PAGE_URL, SITE_URL } from "./config";

export const metadata = {
  title: "Innovation AI Hackathon",
  description:
    "Innovation AI is a public online hackathon hosted by Butt Networks, January 15–22, 2027. Build and ship an AI-powered product. Open to ages 13+, solo or teams.",
  keywords: [
    "AI hackathon",
    "online hackathon",
    "Innovation AI",
    "Butt Networks hackathon",
    "AI competition",
    "student hackathon",
    "global hackathon",
  ],
  alternates: { canonical: "/hackathon" },
  openGraph: {
    title: "Innovation AI Hackathon | Butt Networks",
    description:
      "A public, online hackathon hosted by Butt Networks. Innovate, build, and ship an AI-powered product, January 15–22, 2027.",
    url: "/hackathon",
    siteName: "Butt Networks",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/favicon.png",
        width: 1024,
        height: 1024,
        alt: "Innovation AI Hackathon by Butt Networks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovation AI Hackathon | Butt Networks",
    description:
      "Build and ship an AI-powered product at Innovation AI, January 15–22, 2027.",
    images: ["/favicon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Innovation AI Hackathon",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Event",
      "@id": `${PAGE_URL}/#event`,
      name: "Innovation AI Hackathon",
      description:
        "A public, online AI hackathon hosted by Butt Networks for participants ages 13 and older.",
      startDate: "2027-01-15T21:00:00+05:00",
      endDate: "2027-01-22T21:00:00+05:00",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      location: { "@type": "VirtualLocation", url: DEVPOST },
      image: [`${SITE_URL}/favicon.png`],
      organizer: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Butt Networks",
        url: SITE_URL,
      },
      isAccessibleForFree: true,
      inLanguage: "en",
      url: DEVPOST,
      offers: {
        "@type": "Offer",
        url: DEVPOST,
        availability: "https://schema.org/InStock",
        price: "0",
        priceCurrency: "USD",
        validFrom: "2027-01-15T21:00:00+05:00",
      },
      audience: { "@type": "PeopleAudience", requiredMinAge: 13 },
    },
  ],
};

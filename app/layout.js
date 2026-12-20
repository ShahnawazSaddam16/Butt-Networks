import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/App-Shell/Navbar";
import Footer from "@/components/App-Shell/Footer";
import Chatbot from "@/components/App-Shell/Chatbot";
import Header from "@/components/landing/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://buttnetworks.com";
const siteTitle = "Butt Networks | Custom Web & Mobile App Development Agency";
const siteDescription =
  "Founded by Shahnawaz Saddam Butt and co-founded by Wahb Amir, Butt Networks builds high-performance websites, SaaS platforms, and AI-powered products.";
const organizationId = `${siteUrl}/#organization`;
const shahnawazPersonId = "https://shahnawaz.buttnetworks.com/#person";
const wahbPersonId = "https://wahb.buttnetworks.com/#person";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Butt Networks",
  },
  description: siteDescription,
  keywords: [
    "Butt Networks",
    "Shahnawaz Saddam",
    "Wahb Amir",
    "Wahb Amir Butt Networks",
    "Butt Networks co-founders",
    "Web Development Pakistan",
    "Next.js Agency",
    "SaaS Development",
    "URL Shortener",
    "AI Resume Builder",
    "ValueMax",
    "Zehna Portfolio",
    "Custom Admin Dashboards",
    "Full-stack Developers",
    "Client Portal",
  ],
  authors: [
    {
      name: "Shahnawaz Saddam Butt",
      url: "https://shahnawaz.buttnetworks.com",
    },
    { name: "Wahb Amir", url: "https://wahb.buttnetworks.com/" },
  ],
  creator: "Butt Networks",
  publisher: "Butt Networks",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Butt Networks",
    images: [
      {
        url: "/favicon.png",
        width: 1024,
        height: 1024,
        alt: "Butt Networks - Professional Web Development",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/favicon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://buttnetworks.com/#organization",
      name: "Butt Networks",
      url: "https://buttnetworks.com",
      logo: `${siteUrl}/favicon.png`,
      sameAs: ["https://github.com/ShahnawazSaddam16"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "technical support",
        url: `${siteUrl}/contact`,
      },
      founder: [
        { "@id": shahnawazPersonId },
        { "@id": wahbPersonId },
      ],
    },
    {
      "@type": "Person",
      "@id": shahnawazPersonId,
      name: "Shahnawaz Saddam Butt",
      url: "https://shahnawaz.buttnetworks.com/",
      image: `${siteUrl}/shahnawaz.jpeg`,
      jobTitle: ["Founder", "Chief Executive Officer"],
      sameAs: ["https://github.com/ShahnawazSaddam16"],
      worksFor: { "@id": organizationId },
    },
    {
      "@type": "Person",
      "@id": wahbPersonId,
      name: "Wahb Amir",
      url: "https://wahb.buttnetworks.com/",
      image: `${siteUrl}/wahb-amir.png`,
      description:
        "Co-founder of Butt Networks and a full-stack and AI engineer building production-ready web applications and intelligent systems.",
      jobTitle: ["Co-Founder", "Full-Stack Engineer", "AI Developer"],
      sameAs: [
        "https://wahb.buttnetworks.com/",
        "https://github.com/wahb-amir",
        "https://www.linkedin.com/in/wahb-amir",
      ],
      worksFor: { "@id": organizationId },
    },
    {
      "@type": "WebSite",
      "@id": "https://buttnetworks.com/#website",
      url: "https://buttnetworks.com",
      name: "Butt Networks",
      publisher: { "@id": "https://buttnetworks.com/#organization" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://client-portal.buttnetworks.com/#webapp",
      url: "https://client-portal.buttnetworks.com/",
      name: "Butt Networks Client Portal",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web browser",
      creator: { "@id": shahnawazPersonId },
      publisher: { "@id": "https://buttnetworks.com/#organization" },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <Chatbot />
          <main>{children}</main>
          <Footer />
      </body>
    </html>
  );
}
export const metadata = {
  title: "Founder & Co-Founder",
  description:
    "Meet Shahnawaz Saddam Butt, founder and CEO, and Wahb Amir, co-founder of Butt Networks, building full-stack web products and AI-powered systems.",
  keywords: [
    "Wahb Amir",
    "Wahb Amir co-founder",
    "Shahnawaz Saddam Butt",
    "Butt Networks co-founders",
  ],
  authors: [
    {
      name: "Shahnawaz Saddam Butt",
      url: "https://shahnawaz.buttnetworks.com/",
    },
    { name: "Wahb Amir", url: "https://wahb.buttnetworks.com/" },
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Meet the Founder and Co-Founder | Butt Networks",
    description:
      "Meet Shahnawaz Saddam Butt, founder and CEO, and Wahb Amir, co-founder of Butt Networks.",
    url: "/about",
    siteName: "Butt Networks",
    type: "website",
    images: [
      {
        url: "/wahb-amir.png",
        alt: "Wahb Amir, co-founder of Butt Networks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet the Founder and Co-Founder | Butt Networks",
    description:
      "Meet Shahnawaz Saddam Butt, founder and CEO, and Wahb Amir, co-founder of Butt Networks.",
    images: ["/wahb-amir.png"],
  },
};

export default function AboutLayout({ children }) {
  return children;
}

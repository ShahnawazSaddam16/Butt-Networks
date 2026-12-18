export const metadata = {
  title: "Co-Founders",
  description:
    "Meet Shahnawaz Saddam Butt and Wahb Amir, co-founders of Butt Networks, building full-stack web products and AI-powered systems.",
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
    title: "Meet the Co-Founders | Butt Networks",
    description:
      "Meet Shahnawaz Saddam Butt and Wahb Amir, co-founders of Butt Networks.",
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
    title: "Meet the Co-Founders | Butt Networks",
    description:
      "Meet Shahnawaz Saddam Butt and Wahb Amir, co-founders of Butt Networks.",
    images: ["/wahb-amir.png"],
  },
};

export default function AboutLayout({ children }) {
  return children;
}

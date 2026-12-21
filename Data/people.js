
export const people = [
  {
    id: "shahnawaz-saddam-butt",
    name: "Shahnawaz Saddam Butt",
    roles: ["President", "Judge"],
    pinned: true,
    photo: "/shahnawaz.jpeg", // "/people/shahnawaz-saddam-butt.webp"
    bio: "Founder & CEO of Butt Networks; Full-Stack Developer (Next.js, React, Node.js, React Native, Groq AI). 37th of 775 at Hack for Humanity 2026; Finalist at USAII Global AI Hackathon 2026 and a freelancer as well.",
    href: "https://shahnawaz.buttnetworks.com/",
  },
  {
    id: "wahb-amir",
    name: "Wahb Amir",
    roles: ["Vice President"],
    pinned: true,
    photo: "/wahb-amir.png", // "/people/wahb-amir.webp"
    bio: "Full-Stack Engineer & AI Developer (Next.js, TypeScript, Node.js, Python, PyTorch, Rust, PostgreSQL, Docker). 3rd Place at Hack for Humanity 2026; Technical Award at Hackonomics 2026.",
    href: "https://wahb.buttnetworks.com/",
  },
  {
    id: "m-subhan-khan",
    name: "M. Subhan Khan",
    roles: ["Secretary General", "Judge"],
    photo: "/hackathon/subhan.webp",
    bio: "Secretary General on the Innovation AI organizing committee and official Hackathon Judge.",
    href:"https://www.linkedin.com/in/muhammad-subhan-khan-6378aa305/"
  },
  {
    id: "fatima-imran",
    name: "Fatima Imran",
    roles: ["Media Director"],
    photo: undefined,
    bio: "Leads media direction, communications, and community outreach for Innovation AI.",
  },
  {
    id: "shumaim-ahsan",
    name: "Shumaim Ahsan",
    roles: ["Media Co-Director"],
    photo: undefined,
    bio: "Co-leads media direction, communications, and community outreach for Innovation AI.",
  },
  {
    id:"shrie-raam-sathyanarayanan",
    name:"Shrie Raam Sathyanarayanan",
    roles:["Judge"],
    photo:"/hackathon/sathyanarayanan-judge.webp",
    bio:"Health Data Analyst, Oklahoma State University",
    href:"https://www.linkedin.com/in/shrieraam"
  },
  {
    id:"wenqing-li",
    name:"Wenqing Li",
    roles:["Judge"],
    photo:"/hackathon/Weixin-judge2.webp",
    bio:"School-based clinical social worker, APA Family Support Services, San Francisco, U.S.",
    href:"https://www.linkedin.com/in/wenqing-emily-l-54b1b2259"
  }
  // Add more judges here: { id, name, roles: ["Judge"], photo, bio, href }
];

// Pinned judges first; Array.prototype.sort is stable so the rest keep their order.
export const judges = people
  .filter((p) => p.roles.includes("Judge"))
  .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

export const organizers = people.filter((p) =>
  p.roles.some((r) => r !== "Judge")
);

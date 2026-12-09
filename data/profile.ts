export const profile = {
  name: "Soham Choulwar",
  fullName: "Soham Rajesh Choulwar",
  shortLine: "AI engineer. Qualcomm, Bayer, ASU '27.",
  url: "https://sohamchoulwar.vercel.app",
  email: "sohamchoulwar.27@gmail.com",
  photo: { src: "/images/profile.jpeg", width: 1200, height: 1600 },
  links: {
    github: "https://github.com/Soham-1827",
    linkedin: "https://www.linkedin.com/in/soham-choulwar/",
    email: "mailto:sohamchoulwar.27@gmail.com",
  },
  education: {
    school: "Arizona State University",
    degree: "BS + MS in Computer Science (4+1), Minor in Data Science",
    place: "Tempe, AZ",
    graduation: "May 2027",
    gpa: "3.90",
    honors: ["Dean's List", "CodeFlow Spark Challenge winner"],
    coursework: [
      "Data Structures and Algorithms", "Artificial Intelligence", "Machine Learning", "Deep Learning",
      "Operating Systems", "Distributed Systems", "System Design", "DBMS",
    ],
  },
  music: "Bollywood, and Atif Aslam above everyone else.",
} as const;

export const rooms = [
  { href: "/", label: "Lobby" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/games", label: "Games" },
  { href: "/theories", label: "Theories" },
] as const;

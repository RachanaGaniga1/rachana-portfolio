// ============================================================
// portfolioData.js
// Central data file controlling all text, links, and lists
// displayed across the portfolio website.
// ============================================================

export const personalInfo = {
  name: "RACHANA",
  firstName: "RACHANA",
  brandName: "RACHANA", // shown in the preloader, navbar and footer
  title: "Java Full Stack Developer",
  location: "Bengaluru, Karnataka",
  phone: "+91 9019813037",
  emails: {
    primary: "rachanaganiga5@gmail.com",
    secondary: "",
  },
  summary:
    "BCA graduate and Full Stack Java Developer intern at TAP Academy with hands-on expertise in Java, Spring Boot, Hibernate, MySQL, and React. Driven by a passion for problem-solving and clean code, I architect responsive, database-driven web applications from concept to deployment.",
  resumeUrl: "/Rachana_Resume.pdf", // put the PDF inside /public
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/RachanaGaniga1",
  linkedin: "https://www.linkedin.com/in/rachana-81226b371/",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm RACHANA",
  titleHighlight: "Java Full Stack Developer",
  subtitle:
    "BCA graduate and Java Full Stack Developer passionate about clean code, problem-solving, and architecting scalable end-to-end web applications.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:rachanaganiga5@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Rachana_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is allowed here (it is rendered with dangerouslySetInnerHTML) — keep it YOUR OWN trusted text.
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">RACHANA</span>, a BCA graduate and Java Full Stack Developer based in Bengaluru, Karnataka, sharpening my skills through the placement training program at TAP Academy. I work with Java, Spring Boot, Hibernate, MySQL, and React to build responsive, database-driven web applications from concept to deployment. Driven by clean code and problem-solving, I am eager to bring strong algorithmic thinking to a dynamic software development team.`,
  techStack: ["Java", "Spring Boot", "Hibernate", "MySQL", "React"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world products",
  description: "",
  cards: [],
  endText: "",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming",
      skills: [{ name: "Java" }],
    },
    {
      title: "Web",
      skills: [{ name: "HTML" }, { name: "CSS" }, { name: "React" }],
    },
    {
      title: "Database",
      skills: [{ name: "SQL" }],
    },
    {
      title: "Tools",
      skills: [
        { name: "Eclipse" },
        { name: "GitHub" },
        { name: "Visual Studio Code" },
      ],
    },
  ],
};

export const leadershipList = [
  {
    title: "Best Programmer Contest",
    description:
      "Participated in the college Best Programmer contest and earned a certificate recognizing programming and problem-solving performance.",
    role: "Participant",
    badge: "Certified",
  },
];

export const internshipsList = [
  {
    organization: "TAP Academy",
    role: "Java Full Stack Development Intern",
    duration: "Present - 6 Month Duration",
    skills: ["End-to-end application development", "Clean code & problem-solving"],
    tech: ["Java", "Spring Boot", "Hibernate", "MySQL", "React"],
  },
];

export const softSkillsList = [
  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Working effectively with peers to build, review, and deliver end-to-end applications.",
  },
  {
    name: "Communication",
    icon: "💬",
    desc: "Explaining technical ideas and application workflows clearly to teammates and stakeholders.",
  },
  {
    name: "Creativity",
    icon: "💡",
    desc: "Designing intuitive, user-friendly interfaces and practical solutions for everyday problems.",
  },
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Breaking down complex software requirements with structured, algorithmic thinking.",
  },
];

export const projects = [
  {
    id: "organ-donation-management-system",
    number: "01",
    badge: "🚀 Flagship Project", // use null for no badge
    title: "Organ Donation Management System",
    description:
      "Delivers zero-error digital record management to prevent data loss and duplication while providing 24/7 self-service accessibility for donors and families.",
    techTags: ["Java", "SQL", "HTML", "CSS"],
    links: { github: "", demo: "" }, // demo "" shows "Demo Coming Soon"
    isFlagship: true,
  },
];

// Used only by the optional Certificates component (bonus step)
export const certificates = {
  featured: [
    {
      name: "Best Programmer Contest",
      issuer: "Shree Guru Sudhindra Degree College",
      icon: "🏅",
    },
  ],
  viewAllUrl: "https://www.linkedin.com/in/rachana-81226b371/",
};

export const education = {
  degree: "Bachelor of Computer Application",
  institution: "Shree Guru Sudhindra Degree College",
  cgpa: "2023 - 2026",
  graduation: "2026",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [],
  credential: "Bachelor of Computer Application",
  copyright: `© ${new Date().getFullYear()} RACHANA | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

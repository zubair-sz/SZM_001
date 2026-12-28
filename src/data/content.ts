export const profile = {
  name: "Mohammed Zubair",
  fullName: "Mohammed Zubair Mohammed Haroon",
  title: "Java Backend & Full Stack Developer",
  location: "Pune, Maharashtra, India",
  tagline:
    "I build secure, scalable and maintainable applications with modern backend and frontend technologies.",
  email: "zubairmohammed664@gmail.com",
  github: "https://github.com/zubair-sz",
};

export const about = {
  heading: "Beyond The Code",
  paragraphs: [
    "I'm a Java Backend and Full Stack Developer with hands-on experience building backend applications, RESTful APIs, and web applications.",
    "I work with Java, Spring Boot, React.js, and Node.js, with experience in reactive programming, database integration, authentication, and test automation.",
    "I enjoy building secure, maintainable, and scalable software solutions.",
  ],
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { category: "Programming", skills: ["Java", "JavaScript", "TypeScript", "SQL"] },
  {
    category: "Backend",
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring WebFlux",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "Node.js",
      "Express.js",
    ],
  },
  {
    category: "Reactive Programming",
    skills: ["R2DBC", "Project Reactor", "Mono", "Flux"],
  },
  { category: "Frontend", skills: ["React.js", "HTML5", "CSS3"] },
  { category: "Security", skills: ["JWT", "OAuth 2.0", "RBAC", "BCrypt"] },
  {
    category: "Testing",
    skills: ["Playwright", "API Testing", "UI Testing", "Allure Reports"],
  },
  { category: "Database", skills: ["PostgreSQL", "MongoDB"] },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Maven", "Docker", "Postman", "Flyway"],
  },
];

export type Project = {
  id: string;
  title: string;
  technologies: string[];
  description: string;
  highlights: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "mf-erp",
    title: "MF ERP Backend Migration",
    technologies: ["Java 25", "Spring Boot", "WebFlux", "R2DBC", "PostgreSQL", "JWT", "Flyway"],
    description:
      "Migrated an existing NestJS backend application to a reactive Java backend using Spring Boot and WebFlux.",
    highlights: [
      "Reactive REST APIs using Mono and Flux.",
      "Non-blocking database access with R2DBC.",
      "JWT authentication and refresh-token rotation.",
      "Role-based access control.",
      "PostgreSQL and Flyway integration.",
      "Centralized exception handling.",
    ],
  },
  {
    id: "kitecyber",
    title: "Kitecyber E2E Test Automation",
    technologies: ["TypeScript", "Playwright", "API Testing", "Allure"],
    description:
      "Developed automated end-to-end tests to validate application workflows, UI functionality, APIs, and access control.",
    highlights: [
      "Playwright automation.",
      "UI and API testing.",
      "Reusable fixtures and page objects.",
      "Allure reporting.",
      "Organized automation workflows.",
    ],
  },
  {
    id: "laser-shop",
    title: "Local Laser Cutting Shop Management System",
    technologies: ["Java", "Spring Boot", "React.js", "PostgreSQL"],
    description:
      "Developed a management application for daily business operations, customer orders, and inventory.",
    highlights: [
      "Order management.",
      "Inventory management.",
      "Billing details.",
      "React-based user interface.",
      "Spring Boot backend.",
    ],
  },
  {
    id: "room-mgmt",
    title: "Room Management System",
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB"],
    description:
      "Developed a web application for managing room availability, bookings, and facility maintenance.",
    highlights: [
      "Room allocation.",
      "Booking management.",
      "MongoDB schemas.",
      "Administrative controls.",
    ],
  },
];

export const experience = [
  {
    company: "Correct Claude Pvt. Ltd.",
    role: "Full Stack Developer",
    location: "Pune, India",
    period: "June 2026 – Present",
    responsibilities: [
      "Develop application features using Java, Spring Boot, and Node.js.",
      "Build RESTful APIs and business logic.",
      "Implement JWT authentication and role-based access control.",
      "Work with PostgreSQL and MongoDB.",
      "Debug applications and improve existing features.",
      "Collaborate using Git and GitHub.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Systel Institute of Technology",
  location: "Dhule, India",
  graduated: "2025",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

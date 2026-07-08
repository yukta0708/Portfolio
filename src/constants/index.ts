// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  mongodb,
  git,
  figma,
  meta,
  linkedin,
  github,
} from "../assets";

// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "About",
    link: null,
  },
  {
    id: "work",
    title: "Work",
    link: null,
  },
  {
    id: "contact",
    title: "Contact",
    link: null,
  },
  {
    id: "source-code",
    title: "GitHub",
    link: "https://github.com/yukta0708",
  },
] as const;

// Services
export const SERVICES = [
  {
    title: "Backend Development",
    icon: backend,
  },
  {
    title: "REST API Design",
    icon: mobile,
  },
  {
    title: "Database Management",
    icon: web,
  },
  {
    title: "Web Technologies",
    icon: creator,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Backend Development",
    icon: backend,
  },
  {
    name: "REST APIs",
    icon: mobile,
  },
  {
    name: "Database Design",
    icon: web,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Spring Boot",
    icon: creator,
  },
  {
    name: "MySQL",
    icon: mongodb,
  },
] as const;

// Experiences
export const EXPERIENCES = [
  {
    title: "BCA Student",
    company_name: "KTHM College, Nashik",
    icon: web,
    iconBg: "#E6DEDD",
    date: "June 2021 - May 2024",
    points: [
      "Completed Bachelor of Computer Applications with a focus on programming and application development.",
      "Built a strong base in databases, problem solving, and software fundamentals.",
      "Prepared for advanced study through practical projects and technical learning.",
    ],
  },
  {
    title: "MCA Student",
    company_name: "MET Bhujbal Knowledge City, Nashik",
    icon: meta,
    iconBg: "#383E56",
    date: "Aug 2024 - Present",
    points: [
      "Pursuing advanced study in Java, Spring Boot, OOP, SQL, and web technologies.",
      "Building full-stack projects focused on REST APIs, backend logic, and database design.",
      "Strengthening problem solving and application development through hands-on practice.",
    ],
  },
  {
    title: "Full Stack Java Developer Intern",
    company_name: "RRY AI Solutions, Nashik",
    icon: backend,
    iconBg: "#E6DEDD",
    date: "Jan 2026 - June 2026",
    points: [
      "Developed backend features using Java and Spring Boot to improve application performance and scalability.",
      "Designed and implemented REST APIs following MVC architecture and OOP principles.",
      "Wrote optimized SQL queries in MySQL and improved database performance.",
      "Debugged issues, refactored code, and improved system efficiency.",
    ],
  },
] as const;

// Projects
export const PROJECTS = [
  {
    name: "Nursery Website",
    description:
      "Full-stack web application for plant inventory management and online purchasing built with Java, MySQL, HTML, CSS, and JavaScript.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "mysql",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: "./project-images/nursery.svg",
    source_code_link: "https://github.com/yukta0708",
    live_site_link: "https://github.com/yukta0708?tab=repositories",
  },
  {
    name: "QR Code Attendance System",
    description:
      "Secure attendance management system with QR code authentication, 60-second expiration, role-based dashboards, and automated report generation.",
    tags: [
      {
        name: "spring-boot",
        color: "blue-text-gradient",
      },
      {
        name: "security",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: "./project-images/attendance.svg",
    source_code_link: "https://github.com/yukta0708",
    live_site_link: "https://github.com/yukta0708?tab=repositories",
  },
  {
    name: "Smart Team Collab",
    description:
      "Team collaboration platform for task assignment, deadline tracking, and progress monitoring with structured backend logic and database integration.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "spring-boot",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: "./project-images/team-collab.svg",
    source_code_link: "https://github.com/yukta0708",
    live_site_link: "https://github.com/yukta0708?tab=repositories",
  },
] as const;

export const SOCIALS = [
  {
    name: "Linkedin",
    icon: linkedin,
    link: "https://www.linkedin.com/in/yukta-savdekar-ab59b0272/",
  },
  {
    name: "GitHub",
    icon: github,
    link: "https://github.com/yukta0708",
  },
] as const;

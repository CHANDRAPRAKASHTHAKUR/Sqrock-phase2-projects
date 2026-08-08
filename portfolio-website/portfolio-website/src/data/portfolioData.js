// ============================================================
// EDIT THIS FILE to personalize your portfolio.
// This is the ONLY file you need to change to update your
// name, bio, skills, projects, education, and contact info.
// ============================================================

export const profile = {
  name: "Chandra Prakash Thakur",
  title: "Full Stack Web Developer",
  bio: "I'm a passionate web developer who loves building clean, functional, and user-friendly digital experiences. Currently interning at Sqrock IT Solutions, sharpening my skills in React, JavaScript, and modern web development.",
  location: "Ranchi Jharkhand, India",
  email: "krishnasharma@12.gmail.com",
  phone: "+91 98765 43210",
  resumeUrl: "/resume.pdf", // Place your resume PDF in the public/ folder with this name
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    instagram: "https://instagram.com/yourusername",
  },
};

export const about = {
  intro: "Hi, I'm a Computer Science student and aspiring full stack developer with a strong interest in building real-world web applications.",
  goals: "My goal is to become a skilled software engineer, contribute to impactful projects, and continuously grow through hands-on learning and internships like this one at Sqrock IT Solutions.",
  education: "Pursuing BAC in Computer Science Engineering.",
};

export const skills = [
  { name: "HTML5", level: 90 },
  { name: "CSS3 / Tailwind CSS", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React.js", level: 75 },
  { name: "Node.js", level: 60 },
  { name: "Git & GitHub", level: 80 },
];

export const projects = [
  {
    id: 1,
    title: "FoodExpress - Food Delivery System",
    description: "A responsive food delivery web app with restaurant browsing, search & filters, cart management, and checkout flow. Built with React, Tailwind CSS, and Context API.",
    image: "https://loremflickr.com/500/300/webdevelopment,laptop?lock=501",
    tech: ["React", "Tailwind CSS", "React Router", "Context API"],
    githubUrl: "https://github.com/yourusername/food-delivery-system",
    liveUrl: "",
  },
  {
    id: 2,
    title: "Personal Portfolio Website",
    description: "This very website — a responsive personal portfolio showcasing my skills, projects, and experience, built from scratch during my internship.",
    image: "https://loremflickr.com/500/300/portfolio,workspace?lock=502",
    tech: ["React", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/yourusername/portfolio-website",
    liveUrl: "",
  },
  {
    id: 3,
    title: "Your Next Project",
    description: "Add a description of another project you've built — what problem it solves and what you learned building it.",
    image: "https://loremflickr.com/500/300/coding,programming?lock=503",
    tech: ["Tech", "Stack", "Here"],
    githubUrl: "",
    liveUrl: "",
  },
];

export const experience = [
  {
    id: 1,
    type: "Internship",
    title: "Web Development Intern",
    place: "Sqrock IT Solutions",
    duration: "2026",
    description: "Working on real-world web development projects, learning React, state management, API integration, and professional Git workflows.",
  },
  {
    id: 2,
    type: "Education",
    title: "BCA in Computer Science",
    place: "Your College/University Name",
    duration: "2023 - 2027",
    description: "Studying core computer science concepts, data structures, and web technologies.",
  },
];

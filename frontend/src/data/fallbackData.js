// Used only when the API is unreachable (e.g. previewing the frontend
// without the backend running) so the site never shows a blank page.
// Values mirror the verified information provided for Ganesh — nothing
// here is fabricated.

export const fallbackProfile = {
  name: "Ganesh Palisetty",
  headline: "Full-Stack Web Developer · Android Developer · Cloud Enthusiast",
  heroTitle: "Building digital experiences that matter.",
  heroSubtitle:
    "I build scalable web applications, native Android apps, and cloud-powered systems — from database schema to deployed product.",
  bio: "Ganesh Palisetty is a full-stack web and Android developer studying at NRI Institute of Technology, NRI University. He builds products end to end — architecture, backend, interface, and deployment — with a focus on scalable, database-driven systems.",
  university: "NRI Institute of Technology / NRI University",
  phone: "+91 8500808895",
  email: "",
  availability: "Open to opportunities",
  isAvailable: true,
  social: { github: "", linkedin: "", twitter: "", whatsapp: "" },
  resumeUrl: "",
};

export const fallbackSkills = [
  { category: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Lucide React"] },
  { category: "Backend", items: ["Node.js", "Express.js", "PHP", "XAMPP", "REST APIs"] },
  { category: "Database", items: ["MongoDB", "MongoDB Atlas", "MySQL", "Database Organization", "Database Architecture"] },
  { category: "Cloud", items: ["AWS Cloud", "Cloud Architecture", "Cloudinary", "Git", "GitHub", "Postman"] },
  { category: "Mobile", items: ["Android Studio", "IntelliJ IDEA", "Native Android Development", "Mobile Application Development"] },
  { category: "Professional", items: ["Technical Communication", "Team Leadership", "Task Management", "Project Coordination", "Mentoring", "Problem Solving", "Technical Instruction"] },
];

export const fallbackExperience = [
  {
    type: "Education",
    title: "Full-Stack, Android & Cloud Studies",
    organization: "NRI Institute of Technology / NRI University",
    description:
      "Building a foundation across full-stack web development, native Android development, database architecture, and cloud systems.",
    isOngoing: true,
  },
];

export const howIBuildSteps = [
  { step: "01", title: "Understand", description: "Get clear on the problem and who it's for before writing any code." },
  { step: "02", title: "Plan", description: "Define the architecture, data model, and technical requirements." },
  { step: "03", title: "Design", description: "Shape a clear, usable experience around the real workflow." },
  { step: "04", title: "Build", description: "Develop scalable, maintainable software, one working piece at a time." },
  { step: "05", title: "Test", description: "Validate correctness, edge cases, and reliability before it ships." },
  { step: "06", title: "Deploy", description: "Ship it, then keep improving it with real feedback." },
];

export const credibilityItems = [
  { title: "Full-Stack Development", description: "React front ends backed by Node.js and Express APIs." },
  { title: "Android Development", description: "Native Android applications built in Android Studio." },
  { title: "Cloud Architecture", description: "AWS-backed systems with Cloudinary media delivery." },
  { title: "Database Engineering", description: "MongoDB and MySQL schema design and architecture." },
  { title: "Technical Leadership", description: "Coordinating tasks, mentoring, and guiding teams." },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

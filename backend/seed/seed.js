/**
 * Seeds only verified, real information supplied for Ganesh Palisetty:
 * profile basics, the technical skill list, and the one confirmed
 * education entry. No projects, employers, stats, or achievements are
 * invented — those should be added for real through the Admin Portal.
 *
 * Run with: npm run seed
 */
require("dotenv").config();
const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const Profile = require("../models/Profile");
const Skill = require("../models/Skill");
const Experience = require("../models/Experience");

const skills = [
  // Frontend
  { name: "React", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Framer Motion", category: "Frontend" },
  { name: "Lucide React", category: "Frontend" },
  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "PHP", category: "Backend" },
  { name: "XAMPP", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  // Database
  { name: "MongoDB", category: "Database" },
  { name: "MongoDB Atlas", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "Database Organization", category: "Database" },
  { name: "Database Architecture", category: "Database" },
  // Cloud
  { name: "AWS Cloud", category: "Cloud" },
  { name: "Cloud Architecture", category: "Cloud" },
  { name: "Cloudinary", category: "Cloud" },
  { name: "Git", category: "Cloud" },
  { name: "GitHub", category: "Cloud" },
  { name: "Postman", category: "Cloud" },
  // Mobile
  { name: "Android Studio", category: "Mobile" },
  { name: "IntelliJ IDEA", category: "Mobile" },
  { name: "Native Android Development", category: "Mobile" },
  { name: "Mobile Application Development", category: "Mobile" },
  // Professional
  { name: "Technical Communication", category: "Professional" },
  { name: "Team Leadership", category: "Professional" },
  { name: "Task Management", category: "Professional" },
  { name: "Project Coordination", category: "Professional" },
  { name: "Mentoring", category: "Professional" },
  { name: "Problem Solving", category: "Professional" },
  { name: "Technical Instruction", category: "Professional" },
].map((s, i) => ({ ...s, order: i }));

const experience = [
  {
    type: "Education",
    title: "Full-Stack, Android & Cloud Studies",
    organization: "NRI Institute of Technology / NRI University",
    description:
      "Building a foundation across full-stack web development, native Android development, database architecture, and cloud systems.",
    isOngoing: true,
    order: 0,
  },
];

async function run() {
  await connectDB();

  // --- Admin bootstrap ---
  const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase();
  if (adminEmail && process.env.ADMIN_PASSWORD) {
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await Admin.create({
        name: process.env.ADMIN_NAME || "Ganesh Palisetty",
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD,
      });
      console.log(`Admin account created for ${adminEmail}. Log in, then change the password.`);
    } else {
      console.log("Admin account already exists — skipped.");
    }
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set — skipped admin bootstrap.");
  }

  // --- Profile ---
  const existingProfile = await Profile.findOne();
  if (!existingProfile) {
    await Profile.create({
      phone: "+91 8500808895",
      university: "NRI Institute of Technology / NRI University",
    });
    console.log("Profile document created.");
  } else {
    console.log("Profile already exists — skipped.");
  }

  // --- Skills ---
  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany(skills);
    console.log(`Inserted ${skills.length} skills.`);
  } else {
    console.log("Skills already exist — skipped.");
  }

  // --- Experience ---
  const experienceCount = await Experience.countDocuments();
  if (experienceCount === 0) {
    await Experience.insertMany(experience);
    console.log(`Inserted ${experience.length} experience entr${experience.length === 1 ? "y" : "ies"}.`);
  } else {
    console.log("Experience already exists — skipped.");
  }

  console.log("\nSeed complete. Add real projects through the Admin Portal at /admin.");
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

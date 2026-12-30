export const profile = {
  name: "Prithviraj A Bhori",
  first: "Prithviraj",
  role: "Frontend Engineer & UI/UX Designer",
  email: "imprithvi2003@gmail.com",
  phone: "+91 88844 00044",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/Lazzy-bug",
  linkedin: "https://www.linkedin.com/in/prithvi-bhori-b29124281/",
  figma: "https://www.figma.com/@lazzybug",
};

export const nav = [
  ["About", "about"], ["Work", "pillars"], ["Skills", "foundation"],
  ["Journey", "archives"], ["Artifacts", "artifacts"], ["Contact", "contact"],
];

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const projects = [
  { title: "Secure Print", kind: "Full-Stack", sub: "Real-time document security",
    text: "A real-time, secure document printing system built on Vite + React with Socket.IO-powered live status updates, ensuring end-to-end document integrity.",
    points: ["Instant status changes over Socket.IO", "Scalable Node.js and MongoDB backend"],
    stack: ["Vite", "React", "Socket.IO", "Node.js", "MongoDB"], image: u("photo-1666101041092-468eb2818c87") },
  { title: "Movie Database", kind: "Design · In progress", sub: "UI/UX design showcase",
    text: "A high-fidelity UI/UX design for movies and TV shows, emphasising actor and director insights, visual storytelling and pixel-perfect responsive layouts.",
    points: ["Designed in Figma"],
    stack: ["Wireframing", "UI/UX", "Prototyping", "Figma"], image: u("photo-1614020661498-fef5b2293108") },
  { title: "Online Voting System", kind: "Full-Stack", sub: "Secure voting platform",
    text: "A robust Django full-stack voting platform with strict server-side validation, secure authentication and tamper-proof ballot architecture.",
    points: ["Real-time vote casting", "Results visualisation"],
    stack: ["Django", "Python", "SQL", "Auth"], image: u("photo-1722238451613-655732282ff2") },
  { title: "Blood Bank Management", kind: "Healthcare", sub: "Healthcare UI platform",
    text: "An intuitive healthcare management interface with real-time blood-type search, donor tracking and a critical-resource dashboard built in React.",
    points: ["Donor and patient records", "Real-time blood group search"],
    stack: ["React", "Tailwind", "Node.js", "MongoDB"], image: u("photo-1767449441925-737379bc2c4d") },
];

export const skills = [
  ["Frontend & Design", [["HTML5", 95], ["CSS3", 92], ["Tailwind CSS", 92], ["React", 90], ["JavaScript", 88], ["UI/UX Design", 87]]],
  ["Backend & Data", [["MySQL", 80], ["Node.js", 78], ["Python", 75], ["MongoDB", 72], ["Django", 70]]],
  ["Architecture & Tools", [["Git / GitHub", 88], ["Linux", 75], ["Docker", 68], ["Jenkins", 65], ["Kubernetes", 60]]],
];

export const moreSkills = ["SQL", "Vite", "Responsive Design", "Socket.IO", "Express.js", "CI/CD", "GitLab CI", "AWS", "Azure", "GitLab", "VS Code", "Figma", "Claude Code"];

export const experience = [
  { when: "Nov 2025 – May 2026", title: "MERN Stack Development", org: "Pentagon Space, BTM Layout, Bengaluru",
    text: "Completed a 6-month training program focused on MERN Stack development.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"] },
  { when: "2025", title: "DevOps Engineering Intern", org: "Roman Technologies",
    text: "Implemented CI/CD pipelines with Jenkins, GitLab CI and Docker, and worked on AI-driven automation and optimisation of cloud infrastructure (AWS, Azure). Also developed a To-Do List app and a Weather Forecasting app.",
    tags: ["CI/CD", "DevOps", "Automation"] },
  { when: "2022", title: "Python for Data Science", org: "Edu-Tech",
    text: "Trained in Python programming and data structures. Built two hands-on projects: a Third Umpire Decision System and Eye Blink Detection.",
    tags: ["Python", "Data Structures"] },
];

export const education = [
  { when: "Nov 2021 – May 2025", title: "B.Tech, Computer Science & Engineering", org: "K.C.T Engineering College, Kalaburagi", score: "CGPA 8.1",
    text: "Algorithmic thinking, software engineering principles, database management, networks and distributed systems architecture." },
  { when: "Jul 2019 – May 2021", title: "12th Grade", org: "Jawahar Navodaya Vidyalaya, Raichur", score: "78%" },
];

const cert = "https://www.freecodecamp.org/certification/fccd8e1be71-b9ec-4ef2-8e5c-caa21c146c1f/";
export const certifications = [
  ["Responsive Web Design", cert + "responsive-web-design"],
  ["JavaScript Algorithms and Data Structures", cert + "javascript-algorithms-and-data-structures-v8"],
];
export const softSkills = ["Teamwork", "Problem-solving", "Communication", "Adaptability"];

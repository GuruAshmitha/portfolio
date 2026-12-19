// All content below is taken from the resume and certificates provided. Nothing is invented.
export const profile = {
  name: "Guru Ashmitha R",
  email: "guruashmitha.r2024ece@sece.ac.in",
  phone: "7339373133",
  github: "https://github.com/GuruAshmitha",
  linkedin: "https://www.linkedin.com/in/guru-ashmitha-r-b1278a333",
  skillrack: "https://www.skillrack.com/faces/resume.xhtml?id=361896&key=64be3d78011685947b8de655e2799f209a9bd1e0",
  resume: "/Guru_Ashmitha_R_Resume.docx",
};

export const focus = ["Analog VLSI", "RTL Design", "SystemVerilog", "Digital Verification", "Semiconductor Technology"];

export const skillGroups = [
  { title: "Focus Areas", note: "Current specialisation", items: focus },
  { title: "Programming", items: ["C", "Java", "Arduino Programming"] },
  { title: "Web Technologies", items: ["HTML", "CSS", "JavaScript"] },
  { title: "EDA & Tools", items: ["Cadence Virtuoso", "VSCode", "GitHub", "Canva", "PowerPoint"] },
  { title: "Applied in Projects", note: "From project tech stacks", items: ["Python", "MATLAB/Simulink", "ESP32 / IoT", "OpenCV", "YOLOv8", "XGBoost", "LSTM", "Flask"] },
];

export const projects = [
  {
    id: "01", title: "NeuroGuard", subtitle: "AI & IoT-Based Dementia Wandering Detection System", glyph: "eye",
    details: "Intelligent patient-monitoring system using YOLOv8, ByteTrack and Random Forest to detect and predict wandering behaviour. ESP32 with door and vibration sensors feeds risk assessment.",
    outcome: "Delivers family alerts and patient-safety monitoring.",
    stack: ["Python", "YOLOv8", "OpenCV", "ByteTrack", "Random Forest", "ESP32", "IoT"],
  },
  {
    id: "02", title: "Engine Leak Detection & Recommendation", subtitle: "Hybrid Physics + AI Fault Diagnosis", glyph: "wave",
    details: "Real-time engine condition monitoring and fault diagnosis using a hybrid Physics + AI approach. Detects leaks, localises the fault section and classifies severity.",
    outcome: "Supports Go/No-Go decisions; a PDF-based RAG module recommends corrective actions with no additional hardware.",
    stack: ["Python", "MATLAB/Simulink", "XGBoost", "LSTM", "RAG", "Flask", "Web Dashboard"],
  },
  {
    id: "03", title: "Smart Door Security & Intrusion Detection", subtitle: "ESP32 · IoT · Blynk", glyph: "chip",
    details: "IoT security system using ESP32 with vibration, magnetic and IR sensors to detect forced entry and intrusion. Includes a buzzer, OLED display, Blynk dashboard and QR-enabled web dashboard.",
    outcome: "Real-time monitoring and security alerts.",
    stack: ["ESP32", "IoT", "Blynk", "Sensors", "OLED"],
  },
  {
    id: "04", title: "Hope Cart", subtitle: "Inclusive E-commerce Platform for Disabled People", glyph: "cart",
    details: "Accessible e-commerce website for all categories of disability, with voice assistance, screen-reader compatibility and a mobility-friendly UI.",
    outcome: "Easy access to essential products, affordable pricing and quick delivery, promoting independence.",
    stack: ["HTML", "CSS", "JavaScript", "Accessibility"],
  },
];

export const education = [
  { degree: "B.E. Electronics & Communication Engineering", school: "Sri Eshwar College of Engineering, Coimbatore", score: "CGPA 8.0", period: "Pursuing" },
  { degree: "HSC", school: "Vivek Vidyalaya Matric Higher Secondary School", score: "90.3%", period: "2022 – 2024" },
  { degree: "SSLC", school: "Vivek Vidyalaya Matric Higher Secondary School", score: "96.6%", period: "2021 – 2022" },
];

export const internships = [
  { org: "Roots Multiclean Ltd.", period: "4 Dec 2025 – 24 Dec 2025", note: "Internship training completion certificate (ref. RIL/HRD/26/080)." },
  { org: "Niagara Automations", period: "6 Jan 2026 – 20 Jan 2026", note: "10-day internship; exposed to operational and technical processes relevant to the ECE curriculum." },
];

export const certifications = [
  { name: "Introduction to C", by: "Sololearn" },
  { name: "Arduino Programming for Absolute Beginners", by: "Udemy" },
  { name: "VLSI Design", by: "In progress" },
  { name: "Toastmasters Persuasive Learning (Level 3)", by: "Toastmasters International" },
];

export const achievements = [
  { title: "Finalist, Caterpillar Tech Challenge 2026", meta: "Team NovaCrafters · SECE", tag: "Competition" },
  { title: "Winner / Runner-up, Createathon 2024 (Web Hackathon)", meta: "Class level · Sri Eshwar College · 27 Dec 2024", tag: "Hackathon" },
  { title: "Paper Presentation, QUBITRON 2K25", meta: "National-level symposium · Coimbatore Institute of Technology · 14 Mar 2025", tag: "Research" },
  { title: "700+ problems solved on SkillRack", meta: "4 certificates · 160+ Bronze badges", tag: "Coding" },
  { title: "Vice President Membership", meta: "Sri Eshwar Toastmasters Club, Chapter 2 · Jan – Jun 2026", tag: "Leadership" },
  { title: "Registration Chair, Humorous & Evaluation Speech Contest", meta: "Toastmasters Area H3 · 21 Sep 2025", tag: "Leadership" },
  { title: "Contest Master, Toastmasters", meta: "Certificate of Appreciation for communication and leadership programs", tag: "Leadership" },
  { title: "Drawing Competition Participant", meta: "Durham University (UK) delegates' visit · 4 Dec 2024", tag: "Participation" },
];

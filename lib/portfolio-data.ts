import { Award, BrainCircuit, Code2, GraduationCap, Layers3, ListTree, Mail, Sparkles } from "lucide-react";

export const profile = {
  name: "Balaji Kommuru",
  role: "UI/UX Designer · Product Design · User Research · Design Systems",
  location: "Philadelphia, USA",
  phone: "+1 (267) 992-9370",
  email: "balajikommuru237@gmail.com",
  summary:
    "Innovative UI/UX Designer with 4+ years of experience designing seamless web and mobile experiences. I translate research into high-fidelity prototypes, design systems, and measurable product outcomes across SaaS, AI, fintech, dashboards, and mobile products.",
  highlights: ["42% higher engagement", "30% conversion lift", "40% faster handoff", "WCAG 2.1 AA champion"],
};

export const navModules = [
  { id: "about", label: "About", icon: BrainCircuit },
  { id: "experience", label: "Experience", icon: ListTree },
  { id: "projects", label: "Projects", icon: Layers3 },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

export type SectionId = (typeof navModules)[number]["id"];

export const experience = [
  {
    company: "HyperNex Technologies",
    role: "Senior UI/UX Designer",
    period: "Jan 2024 – Present",
    place: "USA",
    bullets: [
      "Led end-to-end UI redesign initiatives in Figma and Adobe XD, improving user retention by 35% and reducing bounce rates by 20% across key product surfaces.",
      "Produced 50+ high-fidelity interactive prototypes accelerating developer handoff by 30%, with annotated specs and component documentation in Zeplin.",
      "Designed and maintained a scalable design system — standardized components, tokens, and patterns — cutting UI inconsistencies and reducing handoff time by 40%.",
      "Facilitated usability testing with 100+ participants, uncovering critical friction points and boosting onboarding conversion rates by 25%.",
      "Designed an AI-powered chatbot interface with conversational UX flows, lifting customer engagement by 50% and reducing average resolution time.",
      "Integrated Google Analytics and Hotjar behavioral data into iterative design cycles, improving navigation efficiency by 15% and reducing drop-off at key steps.",
      "Championed WCAG 2.1 AA compliance across all products through audits, contrast checks, and screen reader testing."
    ]
  },
  {
    company: "Xyphramin Technologies",
    role: "UI/UX Designer",
    period: "Jun 2021 – Nov 2022",
    place: "India",
    bullets: [
      "Revamped a B2B SaaS platform from research through launch — redesigned information architecture and user flows, driving 25% higher adoption and securing $500K+ in new revenue.",
      "Redesigned iOS and Android mobile interfaces with a mobile-first approach, achieving 40% higher mobile engagement and improved app store ratings.",
      "Designed 20+ Power BI analytics dashboards with clear data visualization hierarchies, enabling faster strategic decision-making for executive stakeholders.",
      "Created low- and high-fidelity wireframes and prototypes; facilitated stakeholder reviews that reduced approval cycles by 35%.",
      "Ran A/B testing and heatmap analysis via Google Analytics to validate design decisions, lifting conversion rates by 25% across targeted user flows.",
      "Produced comprehensive UX documentation — user flows, interaction specs, style guides — in Confluence and Notion for smooth engineering handoffs."
    ]
  }
];

export const projects = [
  {
    title: "AI-Powered E-Commerce UI Overhaul",
    tag: "AI Commerce",
    description: "A recommendation-led shopping experience with personalized product pages, behavioral analytics, and reusable components across 40+ pages.",
    metrics: ["42% engagement lift", "30% sales conversion lift", "25% UX efficiency gain"],
    stack: ["Figma", "Design Systems", "Analytics", "A/B Testing"],
    figmaUrl: "https://www.figma.com/proto/WlghE7ov2iVWDsbhX4zfT9/E-comm?node-id=7-8&p=f&t=UwhwMWhhhZZPdqtM-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A8",
  },
  {
    title: "Mobile Banking App Redesign",
    tag: "Fintech Mobile",
    description: "Research-led redesign of authentication, onboarding, forms, and micro-interactions for a high-trust mobile banking journey.",
    metrics: ["50% DAU increase", "35% lower drop-off", "3-month launch impact"],
    stack: ["Journey Maps", "Figma", "Prototyping", "Usability Testing"],
    figmaUrl: "https://www.figma.com/proto/mbd2Yhvmw8GbhRLFz6yZir/Portfilio?node-id=184-382&p=f&t=TOjIs1ebaVRmTD9I-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Smart Dashboard for SaaS Analytics",
    tag: "Data UX",
    description: "Executive-ready analytics experience translating complex metrics into clear visual narratives and faster report generation.",
    metrics: ["40% faster reporting", "Reduced cognitive load", "Power BI + Tableau"],
    stack: ["Data Viz", "Power BI", "Tableau", "Information Architecture"],
  }
];

export const skillGroups = [
  { name: "Design Tools", level: 96, skills: ["Figma", "Adobe XD", "Sketch", "InVision", "ProtoPie", "Axure RP", "Balsamiq"] },
  { name: "UX Methods", level: 94, skills: ["User Research", "Usability Testing", "A/B Testing", "Journey Mapping", "Heuristic Evaluation", "Card Sorting", "Personas"] },
  { name: "Visual & Motion", level: 88, skills: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Lightroom", "After Effects"] },
  { name: "Accessibility", level: 91, skills: ["WCAG 2.1 / ADA", "Inclusive Design", "Cognitive Load Reduction", "Screen Reader Testing"] },
  { name: "Analytics", level: 88, skills: ["Google Analytics", "Hotjar", "Amplitude", "Mixpanel", "Tableau", "Power BI"] },
  { name: "Front-End Awareness", level: 82, skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Responsive Design"] },
  { name: "Collaboration", level: 92, skills: ["JIRA", "Confluence", "Miro", "Trello", "Notion", "Agile (Scrum, Kanban)"] },
  { name: "Version Control", level: 78, skills: ["Git", "GitHub", "Bitbucket"] }
];

export const certifications = [
  "Google UX Design Professional Certificate - Coursera",
  "Figma for UX Design - LinkedIn Learning",
  "Intro to UI/UX Design - Le Wagon",
  "Adobe XD Masterclass - Udemy"
];

export const education = [
  { degree: "Master of Science in Computer Science", school: "Rowan University, NJ, USA", period: "Jan 2023 - May 2024" },
  { degree: "Bachelor of Technology in Computer Science & Engineering", school: "Vignan University, India", period: "May 2018 - May 2022" }
];

export const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: "tel:+12679929370" },
  { label: "LinkedIn", value: "LinkedIn", href: "#" },
  { label: "Portfolio", value: "Portfolio", href: "#" }
];

export const sectionIcons = { Code2 };

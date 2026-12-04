export interface LinkConfig {
  label: string;
  url: string | null;
  placeholderNote: string;
  displayValue?: string;
  downloadFilename?: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  featured: boolean;
  summary: string;
  description: string;
  technologies: string[];
  contributions: string[];
  architectureNotes: string[];
  visualType: "pii-guard" | "travel-planner" | "scholarhub";
  github: LinkConfig;
  liveDemo: LinkConfig;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface AchievementItem {
  id: string;
  year: string;
  placement: string;
  title: string;
  organization: string;
  type: "Competition" | "Hackathon" | "Leadership";
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  highlight?: string;
  details: string[];
  type: "Academic" | "Community";
}

export const PORTFOLIO_DATA = {
  identity: {
    name: "Krishna Smaran Kumar",
    shortName: "KRISHNA SMARAN",
    monogram: "KS",
    location: "Bengaluru, Karnataka, India",
    coordinates: "12.9716° N, 77.5946° E",
    status: "MCA Candidate · Open to Collaborations & Research",
    tagline:
      "Full-Stack Developer | AI/ML Enthusiast | Privacy Engineering Researcher | Creative Technologist",
    heroHeadline: ["BUILDING", "BEYOND", "THE OBVIOUS."],
    heroSubheadline:
      "I build software, explore intelligence and turn complex ideas into useful experiences.",
    heroSupporting:
      "Full-Stack Developer / AI & Privacy Research / Creative Technology.",
  },

  /**
   * CENTRALIZED LINKS & CONTACT CONFIGURATION
   * Primary/secondary contact details, social profiles, and pending assets.
   */
  links: {
    email: {
      label: "Personal Email",
      displayValue: "ksmarankumar2004@gmail.com",
      url: "mailto:ksmarankumar2004@gmail.com",
      placeholderNote: "Primary personal email",
    } satisfies LinkConfig,
    collegeEmail: {
      label: "Academic Email",
      displayValue: "PES1PG25CA400@stu.pes.edu",
      url: "mailto:PES1PG25CA400@stu.pes.edu",
      placeholderNote: "PES University academic email",
    } satisfies LinkConfig,
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/krishna-smaran-kumar-915bb1389",
      placeholderNote: "LinkedIn profile",
    } satisfies LinkConfig,
    github: {
      label: "GitHub",
      url: "https://github.com/ksmarankumar2004-commits",
      placeholderNote: "GitHub profile",
    } satisfies LinkConfig,
    resume: {
      label: "Resume",
      url: "/krishna-smaran-kumar-resume.pdf",
      downloadFilename: "Krishna_Smaran_Kumar_Resume.pdf",
      placeholderNote: "Download updated CV (PDF).",
    } satisfies LinkConfig,
  },

  about: {
    lead: "I'm Krishna Smaran Kumar, a postgraduate computer applications student at PES University with a strong interest in building intelligent, useful and thoughtfully engineered software.",
    paragraphs: [
      "My work sits at the intersection of full-stack development, artificial intelligence, privacy engineering and creative experimentation.",
      "I enjoy understanding how things work, experimenting with emerging technologies and transforming ideas into functional applications.",
      "Outside development, I'm equally interested in music, performance, sketching and creative expression.",
    ],
    quickFacts: [
      { label: "Current Degree", value: "MCA · PES University (2025–Present)" },
      { label: "Undergraduate", value: "BCA · BBHC (2022–2025) · 8.4/10 CGPA" },
      { label: "Primary Focus", value: "Full-Stack Systems & Privacy AI" },
      { label: "Base", value: "Bengaluru, India" },
    ],
  },

  expertise: [
    {
      id: "programming",
      index: "01",
      title: "Programming & Web",
      subtitle: "Core languages and modern full-stack application layers",
      items: [
        { name: "Python", context: "Backend APIs, NLP pipelines & AI tooling" },
        { name: "Java", context: "Object-oriented & application development" },
        { name: "Next.js", context: "App Router, SSR & interactive interfaces" },
        { name: "React.js", context: "Component architecture & state workflows" },
        { name: "JavaScript", context: "Client-side logic & graph algorithms" },
        { name: "SQL", context: "Relational querying & schema modeling" },
        { name: "HTML & CSS", context: "Semantic markup & responsive layout systems" },
      ],
    },
    {
      id: "ai-research",
      index: "02",
      title: "AI & Privacy Research",
      subtitle: "Hybrid detection architectures and automated de-identification",
      items: [
        { name: "spaCy", context: "NLP-based Named Entity Recognition (NER)" },
        { name: "Gemma 3 4B", context: "LLM-based contextual PII detection" },
        { name: "Microsoft Presidio", context: "PII analysis & anonymization research" },
        { name: "Regex Pattern Matching", context: "Deterministic structured entity rules" },
        { name: "Hybrid PII Detection", context: "Confidence scoring & entity merging" },
        { name: "Automated De-identification", context: "Tokenization & residual PII verification" },
      ],
    },
    {
      id: "databases",
      index: "03",
      title: "Databases",
      subtitle: "Structured persistence, relational design, and job tracking",
      items: [
        { name: "PostgreSQL", context: "Relational data modeling & integrity" },
        { name: "MySQL", context: "Application schemas & query optimization" },
        { name: "SQLite", context: "Lightweight embedded job & audit tracking" },
      ],
    },
    {
      id: "tools-coursework",
      index: "04",
      title: "Tools & Coursework",
      subtitle: "Development workflow and academic foundations",
      items: [
        { name: "Git & GitHub", context: "Version control & collaborative workflows" },
        { name: "VS Code & Git Bash", context: "Primary IDE & shell environment" },
        { name: "DevOps & Cloud Architecture", context: "Academic coursework & deployment concepts" },
        { name: "Web & Java Frameworks", context: "PES University MCA core coursework" },
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: "pii-guard",
      number: "01",
      slug: "pii-guard",
      title: "PII-Guard",
      subtitle: "Hybrid AI Framework for PII Detection and Automated De-identification",
      category: "Flagship · AI / Privacy Engineering / Full-Stack",
      year: "2025",
      status: "Flagship & Active Research",
      featured: true,
      summary:
        "A hybrid privacy protection framework designed to detect Personally Identifiable Information in text and HTTP traffic using multiple complementary detection techniques.",
      description:
        "PII-Guard combines deterministic pattern matching, statistical NLP, and local LLM contextual reasoning to identify sensitive entities in unstructured text and live HTTP payloads, followed by token-based de-identification and independent residual verification.",
      technologies: [
        "FastAPI",
        "Python",
        "Next.js",
        "React.js",
        "spaCy",
        "Gemma 3 4B",
        "SQLite",
      ],
      contributions: [
        "Combined regex-based detection, spaCy NER, and Gemma 3 4B for identifying sensitive information across text and HTTP traffic.",
        "Implemented token-based de-identification with deterministic mapping.",
        "Developed an independent verification pass to identify residual PII after masking.",
        "Built FastAPI endpoints for traffic analysis, file uploads, audit reporting, and large-file processing.",
        "Developed a Next.js frontend for inspecting detection results, processing progress, and real-time job monitoring.",
        "Implemented concurrent processing, cancellation handling, and SQLite-based job tracking.",
      ],
      architectureNotes: [
        "Three-stage hybrid pipeline: Regex Rules -> spaCy NER -> Gemma 3 4B Contextual Pass",
        "Entity merging & confidence scoring layer before tokenization",
        "Asynchronous worker queue with cancellation tokens and SQLite state persistence",
      ],
      visualType: "pii-guard",
      github: {
        label: "GitHub Repository",
        url: null,
        placeholderNote: "Repository link placeholder — configure in src/data/portfolio.ts",
      },
      liveDemo: {
        label: "Live Demo",
        url: null,
        placeholderNote: "Deployment URL placeholder — configure in src/data/portfolio.ts",
      },
    },
    {
      id: "smart-travel-planner",
      number: "02",
      slug: "smart-travel-planner",
      title: "Smart Travel Planner",
      subtitle: "Karnataka District Route Explorer",
      category: "Algorithms / Interactive Web",
      year: "2024",
      status: "Completed Project",
      featured: false,
      summary:
        "An interactive travel planning application designed to explore routes across districts in Karnataka.",
      description:
        "Built around a weighted road-network graph connecting districts across Karnataka's Bengaluru and Mysuru divisions, enabling users to compute and explore shortest-path routes interactively in the browser.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Dijkstra's Shortest Path Algorithm",
      ],
      contributions: [
        "Implemented district selection covering regions across the Bengaluru and Mysuru divisions of Karnataka.",
        "Designed a structured road-network graph representation connecting selected districts.",
        "Applied Dijkstra's Shortest Path Algorithm to calculate the shortest available route between selected locations.",
        "Built an interactive route exploration interface for comparing paths and distances.",
      ],
      architectureNotes: [
        "Weighted adjacency graph modeling inter-district road connectivity",
        "Client-side priority-based Dijkstra traversal with step-by-step path reconstruction",
      ],
      visualType: "travel-planner",
      github: {
        label: "GitHub Repository",
        url: null,
        placeholderNote: "Repository link placeholder — configure in src/data/portfolio.ts",
      },
      liveDemo: {
        label: "Live Demo",
        url: null,
        placeholderNote: "Deployment URL placeholder — configure in src/data/portfolio.ts",
      },
    },
    {
      id: "scholarhub",
      number: "03",
      slug: "scholarhub",
      title: "ScholarHub",
      subtitle: "Scholarship Management System",
      category: "Web Application / Database Systems",
      year: "2024",
      status: "Academic Web Project",
      featured: false,
      summary:
        "A scholarship management platform designed to simplify scholarship discovery and application management.",
      description:
        "A structured role-based web system separating student discovery and application workflows from administrative review, backed by relational database modeling and formal system engineering documentation.",
      technologies: [
        "Web Technologies",
        "Relational Database Design",
        "Application Security (CSRF)",
        "ERD & DFD Modeling",
      ],
      contributions: [
        "Designed separate student and administrator login workflows with credential validation and CSRF protection considerations.",
        "Built role-based dashboard modules for scholarship discovery, submission, and administrative review.",
        "Modeled the relational database using core entities: Users, Scholarships, Applications, and Admin.",
        "Authored formal system design artifacts including Entity Relationship Diagrams (ERDs), Data Flow Diagrams (DFDs), and functional test cases.",
      ],
      architectureNotes: [
        "Strict separation between Student and Admin role boundaries",
        "Normalized entity schema linking Users, Scholarships, Applications, and Admin",
      ],
      visualType: "scholarhub",
      github: {
        label: "GitHub Repository",
        url: null,
        placeholderNote: "Repository link placeholder — configure in src/data/portfolio.ts",
      },
      liveDemo: {
        label: "Live Demo",
        url: null,
        placeholderNote: "Deployment URL placeholder — configure in src/data/portfolio.ts",
      },
    },
  ] satisfies ProjectCaseStudy[],

  research: {
    title: "PII-Guard — Hybrid AI Framework for PII Leakage Detection",
    stage: "Ongoing Postgraduate Research",
    summary:
      "Investigating how deterministic rules, statistical NLP, and compact local language models can be orchestrated together to detect and de-identify sensitive information reliably across unstructured text and API traffic.",
    note: "This is an active, ongoing research effort. Evaluation benchmarks and accuracy targets remain under active experimentation.",
    pillars: [
      {
        code: "R-01",
        title: "Multi-Layer Detection",
        topics: [
          "Regex-based pattern matching",
          "NLP-based Named Entity Recognition",
          "LLM-based contextual detection",
        ],
      },
      {
        code: "R-02",
        title: "Tooling & Models",
        topics: ["spaCy", "Microsoft Presidio", "Gemma 3"],
      },
      {
        code: "R-03",
        title: "Fusion & De-identification",
        topics: [
          "Confidence scoring",
          "Entity merging",
          "Automated masking and tokenization",
        ],
      },
      {
        code: "R-04",
        title: "Reliability & Scale",
        topics: [
          "Independent PII verification",
          "Audit logging",
          "Large-scale data processing",
        ],
      },
    ],
  },

  achievements: [
    {
      id: "gemini-pitch",
      year: "2025",
      placement: "1st Place",
      title: "Top-Prompt Creator — Google Gemini Pitch Night Edition",
      organization: "Google Gemini Pitch Night",
      type: "Competition",
    },
    {
      id: "stress-interview",
      year: "2024–25",
      placement: "1st Place",
      title: "Stress Interview — Tech Manthan 3.0",
      organization: "BCA · Tech Manthan 3.0",
      type: "Competition",
    },
    {
      id: "insurance-advisor",
      year: "2024–25",
      placement: "2nd Place",
      title: "Insurance Advisor — Finance Bazaar",
      organization: "BCA · Finance Bazaar",
      type: "Competition",
    },
    {
      id: "decipher-x",
      year: "2024–25",
      placement: "Participant",
      title: "Decipher-X — 24-Hour National Hackathon",
      organization: "St. Francis College in collaboration with Techburn",
      type: "Hackathon",
    },
    {
      id: "aws-advisor",
      year: "2025–Present",
      placement: "Advisor",
      title: "AWS Campus Club — PES University",
      organization: "PES University",
      type: "Leadership",
    },
  ] satisfies AchievementItem[],

  beyondCode: {
    statement:
      "Software is only one medium. Outside the terminal, I explore rhythm, voice, visual expression, competitive play, and storytelling.",
    interests: [
      {
        title: "Singing & Rapping",
        tag: "VOCAL / RHYTHM",
        note: "Exploring cadence, breath control, and lyrical phrasing.",
      },
      {
        title: "Dancing",
        tag: "MOVEMENT",
        note: "Translating tempo and energy into physical choreography.",
      },
      {
        title: "Sketching",
        tag: "VISUAL ART",
        note: "Observational line work, form studies, and visual thinking.",
      },
      {
        title: "Mimicry & Impressions",
        tag: "OBSERVATION",
        note: "Studying vocal mannerisms, timing, and character nuance.",
      },
      {
        title: "Voice Acting",
        tag: "EXPRESSION",
        note: "Modulating tone, pacing, and narrative delivery.",
      },
      {
        title: "Sports & Esports",
        tag: "COMPETITION",
        note: "Team coordination, quick decision-making, and strategy.",
      },
      {
        title: "Books & Web Novels",
        tag: "NARRATIVE",
        note: "Long-form worldbuilding, speculative fiction, and ideas.",
      },
    ],
    languages: [
      { name: "English", level: "Proficient" },
      { name: "Kannada", level: "Proficient" },
      { name: "Hindi", level: "Proficient" },
      { name: "Japanese", level: "Learning" },
      { name: "Tamil", level: "Learning" },
    ],
  },

  educationAndCommunity: [
    {
      id: "mca-pesu",
      period: "2025 – Present",
      degree: "Master of Computer Applications (MCA)",
      institution: "PES University",
      location: "Bengaluru, Karnataka",
      details: [
        "Relevant coursework: Java Application Development, Web Application Frameworks, DevOps, Cloud Architecture, FDE.",
        "Conducting ongoing privacy engineering research with PII-Guard.",
      ],
      type: "Academic",
    },
    {
      id: "aws-pesu",
      period: "2025 – Present",
      degree: "Advisor — AWS Campus Club",
      institution: "PES University",
      location: "Bengaluru, Karnataka",
      details: [
        "Contributing to student cloud community initiatives, technical sessions, and peer learning.",
      ],
      type: "Community",
    },
    {
      id: "kalaangana-pesu",
      period: "2025 – Present",
      degree: "Member — Kalaangana Cultural Club",
      institution: "PES University",
      location: "Bengaluru, Karnataka",
      details: [
        "Active in campus cultural expression, performance, and creative arts.",
      ],
      type: "Community",
    },
    {
      id: "bca-bbhc",
      period: "2022 – 2025",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Dr. B. B. Hegde First Grade College",
      location: "Karnataka",
      highlight: "CGPA: 8.4 / 10",
      details: [
        "Built foundational strength in programming, relational databases, and web application design.",
        "Secured 1st Place in Stress Interview (Tech Manthan 3.0) and 2nd Place in Insurance Advisor (Finance Bazaar).",
      ],
      type: "Academic",
    },
  ] satisfies EducationItem[],

  contact: {
    headline: ["HAVE AN IDEA?", "LET'S BUILD SOMETHING."],
    supporting:
      "Whether it's a challenging technical problem, an interesting collaboration or an idea worth exploring, I'm always interested in meaningful conversations.",
  },
};

// Personal portfolio content. Edit this file to update the site.
// Leave a link as an empty string to hide that button.
// Set enabled: false to keep an entry in the file without showing it.

const portfolioData = {
  profile: {
    name: "Aniket Kumar",
    initials: "AK",
    title: "Software Engineer | Full Stack Developer",
    role: "Software Engineer",
    designation: "SDE-I",
    company: "Rupeek",
    location: "Bangalore, India",
    email: "kraniket5765@gmail.com",
    phone: "+91 8936895765",
    github: "https://github.com/Aniket-explorer",
    githubHandle: "Aniket-explorer",
    githubLabel: "github.com/Aniket-explorer",
    linkedin: "https://www.linkedin.com/in/aniket-kumar-18ak",
    linkedinLabel: "linkedin.com/in/aniket-kumar-18ak",
    resume: "/Aniket_Kumar_SDE-1.pdf",
    resumeLabel: "Resume",
    image: "/profile.png",
    imageAlt: "Portrait of Aniket Kumar",
  },

  seo: {
    title: "Aniket Kumar | Software Engineer",
    description:
      "Portfolio of Aniket Kumar, a Software Engineer and Full Stack Developer based in Bangalore. SDE-I at Rupeek, working on loan management systems and full stack applications.",
    siteName: "Aniket Kumar",
    // Set this to the live site origin, including https, before sharing the page. Leave empty until then.
    siteUrl: "",
    image: "/og.png",
    imageAlt: "Aniket Kumar, Software Engineer and Full Stack Developer",
    locale: "en_IN",
    keywords:
      "Aniket Kumar, Software Engineer, Full Stack Developer, SDE-I, Rupeek, Bangalore",
  },

  hero: {
    eyebrow: "Software Engineer at Rupeek",
    introduction:
      "I am an SDE-I working on Loan Management Systems, building backend services and financial workflows for Personal Loans and Gold Loans.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    focus: ["Loan Management Systems", "Personal Loans", "Gold Loans"],
    stack: ["Java", "Python", "FastAPI", "React.js", ".NET", "MongoDB"],
  },

  about: {
    eyebrow: "About",
    title: "Engineering across backend and frontend",
    paragraphs: [
      "I am a Software Engineer currently working at Rupeek as an SDE-I. I work on Loan Management Systems, building backend services and financial workflows for Personal Loans and Gold Loans. I have experience in Java, Python, JavaScript, C#, .NET, React, Node.js, FastAPI, databases, APIs and cloud technologies.",
      "I enjoy building scalable applications, solving real-world engineering problems and working across backend and frontend technologies.",
    ],
  },

  education: {
    school: "Vellore Institute of Technology Madhya Pradesh",
    location: "India",
    degree: "Bachelor of Technology, Computer Science and Engineering",
    period: "Aug 2021 – June 2025",
    score: "CGPA 8.24/10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],
  },

  certifications: [
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      period: "Jan 2024",
    },
    {
      title: "MERN Full Stack Internship Program",
      issuer: "Ethnus",
      period: "Dec 2023",
    },
    {
      title: "Intro to SQL",
      issuer: "Kaggle",
      period: "Jan 2023",
    },
  ],

  experience: [
    {
      id: "rupeek-sde",
      enabled: true,
      company: "Rupeek",
      position: "Software Engineer (SDE-I)",
      period: "January 2026 – Present",
      location: "Bangalore, India",
      highlights: [
        "Owned end-to-end feature delivery for Personal Loan and Gold Loan systems, from requirement analysis and development to deployment and production monitoring.",
        "Developed loan lifecycle workflows covering loan creation, EMI scheduling, repayment, closure, and adjustment operations.",
        "Designed and optimized REST APIs for loan management and repayment processing, focusing on reliability and transaction accuracy.",
        "Troubleshot production issues involving calculation mismatches, API failures, and data inconsistencies, while supporting bank-mapping automation, CI/CD pipelines, and application monitoring.",
        "Developed LMS Connect components using Python and FastAPI to integrate internal LMS workflows with external loan management vendor APIs.",
        "Created and integrated API endpoints and mapped request/response payloads between internal services and external vendor APIs.",
        "Implemented product-based vendor routing using Flagsmith and supported scheme enrichment and vendor-specific transformations for loan operations.",
        "Implemented validation and error handling for vendor integrations and supported audit-event processing and MongoDB persistence for traceability.",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "MongoDB",
        "REST APIs",
        "Jenkins",
        "Grafana",
        "Flagsmith",
      ],
    },
    {
      id: "rupeek-intern",
      enabled: true,
      company: "Rupeek",
      position: "SDE Intern",
      period: "September 2025 – December 2025",
      location: "Bangalore, India",
      highlights: [
        "Developed backend modules for the Loan Management System using .NET, C#, and MySQL.",
        "Contributed to loan creation, onboarding, and repayment workflows with focus on financial logic and API enhancements.",
        "Worked on reporting improvements, integration testing, and production support for PL and CLM systems.",
        "Debugged and resolved issues across UAT and production environments, improving system reliability.",
      ],
      technologies: [
        ".NET",
        "C#",
        "MySQL",
        "REST APIs",
        "Postman",
        "Git",
        "Grafana",
        "Jenkins",
        "Python",
        "FastAPI",
        "MongoDB",
        "Bruno",
      ],
    },
    {
      id: "uandwe",
      enabled: true,
      company: "UandWe",
      position: "Software Developer Intern",
      period: "July 2025 – August 2025",
      location: "Bangalore, India",
      highlights: [
        "Built Kyotralis, an autonomous vehicle alert system, using React.js and Node.js for real-time alert visualization.",
        "Designed and deployed RESTful APIs, integrated Swagger documentation, and optimized Neo4j graph database structures.",
        "Worked with cross-functional teams integrating Flutter, Python AI models, and Microsoft Azure AI Services.",
        "Optimized API and database operations to improve application responsiveness and scalability.",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Neo4j",
        "Swagger",
        "Flutter",
        "Python",
        "Azure AI",
        "REST APIs",
      ],
    },
    {
      id: "experience-placeholder",
      enabled: false,
      company: "Company Name",
      position: "Role Title",
      period: "Start – End",
      location: "City, Country",
      highlights: ["Describe the work you did in this role."],
      technologies: [],
    },
  ],

  skills: [
    {
      id: "languages",
      title: "Languages",
      items: ["Java", "Python", "JavaScript", "TypeScript", "C#", "SQL"],
    },
    {
      id: "frontend",
      title: "Frontend",
      items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
    },
    {
      id: "backend",
      title: "Backend",
      items: ["FastAPI", "Node.js", "Express.js", ".NET", "REST APIs"],
    },
    {
      id: "databases",
      title: "Databases",
      items: ["MongoDB", "MySQL", "Redis", "Neo4j"],
    },
    {
      id: "tools",
      title: "Tools and Technologies",
      items: [
        "Docker",
        "Jenkins",
        "Git",
        "GitHub",
        "Postman",
        "Swagger",
        "AWS",
        "Azure",
        "Grafana",
        "Jira",
      ],
    },
  ],

  projects: [
    {
      id: "lms-connect",
      enabled: true,
      featured: true,
      title: "LMS-Connect",
      category: "Integration",
      status: "",
      period: "",
      description:
        "A configurable integration layer connecting external vendor LMS APIs with internal LMS services.",
      highlights: [
        "Handles vendor mapping, product mapping, API routing, and payload transformations.",
        "Built to connect external vendor loan-management APIs with internal LMS workflows.",
      ],
      technologies: ["Python", "FastAPI", "MongoDB", "Redis", "Docker"],
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
    {
      id: "job-application-agent",
      enabled: true,
      featured: true,
      title: "Job Application Agent",
      category: "Platform",
      status: "In progress",
      period: "",
      description:
        "An AI-assisted job discovery and application management platform.",
      highlights: [
        "Includes job matching, discovery connectors, application tracking, and safe automation controls.",
      ],
      technologies: [
        "FastAPI",
        "React.js",
        "TypeScript",
        "MongoDB",
        "Redis",
        "Celery",
        "Docker",
      ],
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
    {
      id: "aitaskmanager",
      enabled: true,
      featured: false,
      title: "AITaskManager",
      category: "Full Stack",
      status: "",
      period: "February 2025 – May 2025",
      description:
        "An AI-driven task management system that auto-prioritizes tasks using Gemini AI and user behavior analytics.",
      highlights: [
        "Improved task prioritization accuracy by 40% using prompt engineering and reduced manual planning time by 50%.",
        "Designed scalable backend APIs and integrated secure JWT-based authentication for users.",
      ],
      technologies: ["Next.js", "TypeScript", "Go", "Tailwind CSS", "MongoDB"],
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
    {
      id: "course-bundler",
      enabled: true,
      featured: false,
      title: "Course Bundler",
      category: "Full Stack",
      status: "",
      period: "November 2024 – January 2025",
      description:
        "A full-stack course platform with role-based access control, payments, admin dashboards, and content management APIs.",
      highlights: [
        "Built for 1,000+ concurrent users with role-based access control.",
        "Optimized MongoDB indexing for 60% faster queries and improved system latency by 30%.",
        "Implemented a secure payment flow, admin dashboards, and content management APIs.",
      ],
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
      links: {
        github: "",
        live: "",
      },
      image: "",
    },
    {
      id: "project-placeholder-1",
      enabled: false,
      featured: false,
      title: "Project Title",
      category: "Category",
      status: "",
      period: "",
      description: "Short description of the project.",
      highlights: ["What it does.", "Your contribution."],
      technologies: ["Python", "React.js"],
      links: {
        github: "",
        live: "",
      },
    },
    {
      id: "project-placeholder-2",
      enabled: false,
      featured: false,
      title: "Project Title",
      category: "Category",
      status: "",
      period: "",
      description: "Short description of the project.",
      highlights: ["What it does.", "Your contribution."],
      technologies: [],
      links: {
        github: "",
        live: "",
      },
    },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Let’s talk",
    description:
      "Email me, or connect on LinkedIn and GitHub. You can also download my resume.",
    form: {
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submitText: "Send email",
    },
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  footer: {
    note: "Software Engineer based in Bangalore, India.",
  },
};

export default portfolioData;

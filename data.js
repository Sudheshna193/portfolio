// ═══════════════════════════════════════════════════════════════
//  Sudheshna Vemulavada — Portfolio Data
// ═══════════════════════════════════════════════════════════════

const PORTFOLIO = {
  personal: {
    name: "Sudheshna Vemulavada",
    title: "AI/ML Engineer · Full-Stack Developer · Computer Vision",
    tagline: "Building intelligent systems — from IoT gesture control to AI-powered cultural heritage platforms.",
    email: "sudheshna350@gmail.com", // ← update with your email
    phone: "", // ← add if you'd like
    location: "India",
    bio: `I'm a passionate developer specializing in AI, machine learning, and full-stack development.
    I build end-to-end systems spanning computer vision, NLP, IoT, and modern web applications —
    from gesture-controlled smart environments to AI-driven career guidance platforms.
    I enjoy solving real-world problems with clean code and thoughtful design.`,
    avatar: "https://avatars.githubusercontent.com/u/168824290?v=4",
    resume: "assets/resume/resume.pdf",
    social: {
      github: "https://github.com/Sudheshna193",
      linkedin: "https://www.linkedin.com/in/sudheshna-vemulavada/", // ← add your LinkedIn
      mail: "mailto:sudheshna350@gmail.com",
    },
  },

  skills: [
    { category: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
    { category: "Web", items: ["React.js", "Streamlit", "Flask", "MySQL"] },
    { category: "AI/ML", items: ["OpenCV", "Deep Learning", "NLP"] },
    { category: "Concepts & Tools", items: ["DSA", "OOPS", "CV", "Git"] }
  ],

  internships: [
    {
      role: "Software Trainee",
      company: "Purview India Consulting and Services LLP",
      period: "2025",
      location: "Hyderabad, India",
      description: "Developed a Computer Vision system using Python and OpenCV to automate warehouse box counting. <a href='assets/images/internships/purview_letter.pdf' target='_blank' style='color: var(--accent); text-decoration: underline;'>View Completion Letter</a>",
      tech: ["Python", "OpenCV", "Computer Vision"]
    },
    {
      role: "AI Developer Intern",
      company: "Swecha Summer of AI",
      period: "2025",
      location: "Hyderabad, India",
      description: "Built a Streamlit-based Telugu Cultural Heritage Platform with AI search and an Indian Cultural Heritage Chatbot. <a href='assets/images/internships/swecha_letter.pdf' target='_blank' style='color: var(--accent); text-decoration: underline;'>View Completion Letter</a>",
      tech: ["Python", "Streamlit", "Swecha API", "NLP"]
    },
    {
      role: "Intern",
      company: "TechOptima Private Ltd.",
      period: "2024",
      location: "Hyderabad, India",
      description: "Worked on projects focusing on Conversational AI using Vector DB, NLU, and ChatGPT for text summarization. <a href='assets/images/internships/techoptima_letter.pdf' target='_blank' style='color: var(--accent); text-decoration: underline;'>View Completion Letter</a>",
      tech: ["Conversational AI", "Vector DB", "NLU", "ChatGPT"]
    }
  ],

  projects: [
    {
      title: "Liora — Telugu Cultural Heritage",
      description:
        "A digital platform preserving Telugu cultural heritage with multilingual support, AI content classification, Swecha Corpus API integration, smart search, and interactive riddles — built for rural and semi-urban communities.",
      image:
        "assets/images/projects/LIORA.png",
      tags: ["Python", "Streamlit", "Deep Learning", "NLP", "Swecha API"],
      github: "https://github.com/Sudheshna193/liora-cultural-heritage",
      live: "https://huggingface.co/spaces/Sudheshnaa/telugu-cultural-heritage",
      featured: true,
    },
    {
      title: "IoT Adaptive Gesture Recognition",
      description:
        "Multimodal IoT framework for adaptive gesture recognition — Python backend with MediaPipe & OpenCV for real-time hand tracking, Streamlit dashboard, and native Android app for smart environment control.",
      image:
        "assets/images/projects/IOT-GESTURE.png",
      tags: ["Python", "MediaPipe", "OpenCV", "Streamlit", "Android", "IoT"],
      github:
        "https://github.com/Sudheshna193/IoT---Enabled-Adaptive-Gesture-Recognition-with-Dashboard-for-Smart-Environment-Control",
      live: "",
      featured: false,
    },
    {
      title: "AI Career Guidance Framework",
      description:
        "Full-stack AI career coach built with Next.js, Neon DB, Tailwind, Prisma, Inngest, and Shadcn UI — personalized career guidance powered by Gemini API with modern auth and onboarding flows.",
      image:
        "assets/images/projects/AI-CAREER-COACH.png",
      tags: ["Next.js", "Prisma", "Neon DB", "Tailwind", "Gemini AI", "Inngest"],
      github: "https://github.com/Sudheshna193/AI-Driven-Career-Guidance-Framework",
      live: "",
      featured: false,
    },
    {
      title: "Warehouse Box Counter",
      description:
        "Computer vision tool automating box detection and counting in warehouse environments using YOLOv11 — supports static images, webcam feeds, and video streams with a Tkinter GUI.",
      image:
        "assets/images/projects/Warehouse-Output.png",
      tags: ["Python", "YOLOv11", "OpenCV", "Tkinter", "Computer Vision"],
      github: "https://github.com/MANASA-NUKALA/warehouse-box-counter-cv",
      live: "",
      featured: false,
    },
    {
      title: "Decentralized Cloud Storage",
      description:
        "Blockchain-based file storage platform with SHA-256 encryption, proof-of-work consensus (difficulty=3), and peer-to-peer file upload/download — tamper-proof and decentralized.",
      image:
        "assets/images/projects/Decentralized-output.png",
      tags: ["Python", "Blockchain", "SHA-256", "PoW", "P2P"],
      github: "https://github.com/Sudheshna193/Decentralized-cloud-storage-platform",
      featured: false,
    },
    {
      title: "ECO-HUB",
      description:
        "Sustainability platform promoting eco-friendly living with carbon footprint calculator, green marketplace, educational content, and community engagement tools.",
      image: "assets/images/projects/Ecohub-Output.png",
      tags: ["React", "Node.js", "MongoDB", "Firebase", "HTML/CSS"],
      github: "https://github.com/Sudheshna193/ECO-HUB",
      live: "",
      featured: false,
    },
    {
      title: "Driver Drowsiness Detection",
      description:
        "Real-time driver fatigue detection using Dlib 68-point facial landmark detector and OpenCV — monitors eye aspect ratio to detect drowsy, active, and sleepy states with visual alerts.",
      image:
        "assets/images/projects/Drowsiness-Output.png",
      tags: ["Python", "Dlib", "OpenCV", "Computer Vision"],
      github: "https://github.com/Sudheshna193/Driver-Drowsiness-Detection",
      featured: false,
    },
    {
      title: "Vector DB for PDF Querying",
      description:
        "Python tool integrating FAISS vector databases with PDF processing for efficient semantic document search, retrieval, and AI-powered knowledge management.",
      image: "assets/images/projects/Vector-db.png",
      tags: ["Python", "FAISS", "NLP", "Vector Embeddings", "RAG"],
      github: "https://github.com/Sudheshna193/VECTOR_DB",
      live: "",
      featured: false,
    },
    {
      title: "PDF Query with LangChain",
      description:
        "PDF analysis tool leveraging LangChain and pdfquery to extract, process, and analyze structured and semi-structured PDF documents for information retrieval and NLP applications.",
      image: "assets/images/projects/Pdf-query.png",
      tags: ["Python", "LangChain", "pdfquery", "NLP"],
      github: "https://github.com/Sudheshna193/PDF_QUERY",
      live: "",
      featured: false,
    },
    {
      title: "WOMYN — Yoga Landing Page",
      description:
        "Engaging yoga classes landing page with HTML, CSS & JavaScript — featuring ScrollReveal animations and a modern, responsive design.",
      image: "assets/images/projects/WOMYN.png",
      tags: ["HTML", "CSS", "JavaScript", "ScrollReveal"],
      github: "https://github.com/Sudheshna193/WOMYN",
      live: "",
      featured: false,
    },
  ],

  publications: [
    {
      title: "The Role of Intelligence in IOT Networks",
      venue: "International Journal of Engineering Science and Advanced Technology (IJESAT), Vol 24, Issue 07",
      description: "Research on integrating intelligent models within IoT network architectures.",
      link: "assets/images/publications/iot_paper.pdf" // Update with your actual file path
    },
    {
      title: "Evolution of Trends and Predictions on Social Media",
      venue: "International Journal of Research and Analytical Reviews (IJRAR), Vol 24, Issue 07",
      description: "Analytical study on social media trends and predictive modeling.",
      link: "assets/images/publications/social_media_paper.pdf" // Update with your actual file path
    },
    {
      title: "IoT- Gesture Recognition for Smart Environment Control",
      venue: "International Journal of Recent Trends in Multidisciplinary Research (IJRTMR), Volume 6, Issue 02",
      description: "Research on gesture-based control systems for smart environments.",
      link: "assets/images/publications/gesture_control_paper.pdf" // Update with your actual file path
    }
    
  ],

  certificates: [
    { name: "Web Development", issuer: "Udemy", date: "2025", icon: "💻", link: "assets/images/certs/Web-development.pdf" },
    { name: "Python Development", issuer: "Udemy", date: "2025", icon: "🐍", link: "assets/images/certs/Python.pdf" },
    { name: "Cybersecurity Essentials", issuer: "Cisco", date: "2025", icon: "🛡️", link: "assets/images/certs/Cybersecurity.pdf" },
    { name: "Introduction to Cybersecurity", issuer: "Cisco", date: "2025",icon: "🔒", link: "assets/images/certs/Introduction.pdf" }
  ],

  achievements: [
    {
      title: "Finalist – MSME Hackathon 5.0",
      icon: "🏆"
    },
    {
      title: "Presented Research Paper at International Conference (2025)",
      icon: "📄"
    },
    {
      title: "Certified in Quantum Computing by C-DAC & IIT Roorkee",
      icon: "⚛️"
    },
    {
      title: "Participant – HACK4GOOD Hackathon, Osmania University (2025)",
      icon: "👥"
    },
    {
      title: "Advanced Artificial Intelligence Training – Honeywell Future Skills",
      icon: "✨"
    },
    {
      title: "Government-Certified Robotic Process Automation (RPA) Bootcamp",
      icon: "🤖"
    },
    {
      title: "Completed Training in Generative & Agentic AI - ExcelR EdTech Pvt. Ltd.",
      icon: "🧠"
    },
    {
      title: "Professional Microsoft Office Certification – SETWIN",
      icon: "📑"
    }
  ],

  education: [
    {
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    institution: "Stanley College of Engineering and Technology for Women",
    gpa: "CGPA : 9.16",
    period: "2022 - 2026"
    },
    {
      degree: "Intermediate - MPC",
      institution: "Sri Chaitanya Kalasala",
      gpa: "Percentage: 97.2%",
      period: "2020 - 2022"
    }
  ],
};

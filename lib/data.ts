import {
    Trophy, Users, Award, Code, Briefcase,
    DollarSign, TrendingUp, Mail, Phone, MapPin
} from "lucide-react"

export const skills = [
    { name: "JavaScript", level: 85, category: "Frontend" },
    { name: "React.js", level: 85, category: "Frontend" },
    { name: "Next.js", level: 80, category: "Frontend" },
    { name: "TypeScript", level: 75, category: "Frontend" },
    { name: "Node.js", level: 80, category: "Backend" },
    { name: "Express.js", level: 85, category: "Backend" },
    { name: "MongoDB", level: 90, category: "Database" },
    { name: "PostgreSQL", level: 70, category: "Database" },
    { name: "Git", level: 90, category: "Tools" },
    { name: "Figma", level: 90, category: "Design" },
    { name: "C++", level: 90, category: "Programming" },
    { name: "Python", level: 80, category: "Programming" },
    { name: "C", level: 70, category: "Programming" },
]

export const freelanceProjects = [
    {
        title: "Coachify Tree - EdTech Platform",
        client: "CoachingTree",
        duration: "Freelance",
        budget: "200+ users",
        description: "Developed and deployed a full-stack EdTech platform for a coaching institute with personalized dashboards, subject-wise analytics, and growth trackers using Chart.js.",
        technologies: ["MERN Stack", "JWT Authentication", "Google Sheets API", "Chart.js"],
        outcomes: ["500+ active users", "Role-based access control", "Real-time academic progress visualization"],
        testimonial: "Exceptional work! The platform transformed our coaching institute's digital presence and improved student engagement significantly.",
        github: "#",
        live: "#",
        image: "https://res.cloudinary.com/dcnylaf4h/image/upload/v1751574034/forgeiqcollage1_ubudcx.png",
    },
]

export const personalProjects = [
    {
        title: "QuizItUp - Quiz Game",
        description: "A full-stack multiplayer quiz game featuring real-time gameplay and synchronized question flow with role-based authentication.",
        longDescription: "Developed a full-stack multiplayer quiz game with real-time gameplay. Implemented role-based authentication and dashboards for Admin and Participants.",
        technologies: ["Next.js", "MongoDB", "Tailwind CSS"],
        features: ["Real-time multiplayer gameplay", "Role-based authentication", "Quiz room creation system"],
        github: "https://github.com/abidhussain09/QuizItUp",
        live: "#",
        image: "https://res.cloudinary.com/dh26dmbg3/image/upload/v1754594671/WhatsApp_Image_2025-08-08_at_00.54.07_69849a30_ltmcam.jpg",
        impact: "Showcased strong full-stack development skills",
        challenges: "Implementing real-time synchronization across multiple users",
        solutions: "Utilized REST APIs, session management, and database polling",
    },
    {
        title: "PharmaFlow",
        description: "A web-based platform for real-time drug inventory management and supply chain tracking.",
        longDescription: "Built a full-stack application to manage pharmaceutical inventories and monitor supply chains across different departments.",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
        features: ["Real-time drug inventory tracking", "Role-based dashboards", "Supply chain stage visibility"],
        github: "https://github.com/perwezroshan/pharmaflow",
        live: "#",
        image: "https://res.cloudinary.com/dcnylaf4h/image/upload/v1751574405/Screenshot_2025-07-04_015540_vpwsqx.png",
        impact: "Promoted efficient healthcare logistics",
        challenges: "Coordinating role-based access and ensuring secure data flows",
        solutions: "Used role-based JWT authentication and modular API design",
    },
    {
        title: "URSA 2025 - International Conference Website",
        description: "Official website for the International Conference on Urban Resilience and Sustainable Architecture (URSA) 2025.",
        longDescription:
            "Developed as part of a 3-member team, this Next.js-powered website serves as the official online platform for URSA 2025, hosted at the National Institute of Technology Patna. The site provides detailed information about the conference, including themes, call for papers, submission guidelines, schedules, and sponsorship opportunities.",
        technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
        features: [
            "Conference details and objectives",
            "Call for contributions with submission guidelines",
            "Information on conference proceedings and publications",
            "Sponsor and exhibitor opportunities",
        ],
        github: "https://github.com/iamshobhraj/ursa-2025",
        live: "https://www.ursa2025.in",
        image: "https://www.ursa2025.in/_next/image?url=%2Flogo.png&w=384&q=75",
        impact: "Provided a centralized, accessible platform for URSA 2025, improving outreach and participant engagement.",
        challenges: "Creating a professional and comprehensive platform under strict deadlines.",
        solutions: "Collaborated closely with the organizing committee to gather verified content."
    },
]

export const achievements = [
    {
        title: "Founding Member of Coachify Tree",
        description: "Co-founded an educational technology initiative",
        iconName: "Users",
        date: "2020",
        category: "Leadership",
        details: "Played key role in establishing and growing the platform",
    },
    {
        title: "Top 2% in NPTEL",
        description: "Secured Top 2% position in NPTEL Exam",
        iconName: "Award",
        date: "2023",
        category: "Competition",
        details: "Secured Top 2% rank (out of 21,746 participants) in NPTEL's 'The Joy of Computing using Python' certification exam",
    },
]

export const statsData = [
    { iconName: "Briefcase", value: "3+", label: "Projects", color: "from-blue-500 to-cyan-500" },
    { iconName: "Users", value: "1", label: "Freelance project", color: "from-green-500 to-emerald-500" },
    { iconName: "Users", value: "200+", label: "Users Served", color: "from-purple-500 to-pink-500" },
    { iconName: "Trophy", value: "3+", label: "Achievements", color: "from-amber-500 to-orange-500" },
]
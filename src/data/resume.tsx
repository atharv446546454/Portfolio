import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

interface HackathonLink {
  icon: React.ReactNode;
  title: string;
  href: string;
}

interface ProjectLink {
  icon: React.ReactNode;
  type: string;
  href: string;
}

export const DATA = {
  name: "Atharv Sameer Pednekar",
  initials: "AP",
  url: "https://atharvpednekar.com",
  location: "Goa, India",
  locationLink: "https://www.google.com/maps/place/goa",
  description:
    "Computer Engineering student passionate about full-stack development, AI integration, and building scalable web applications.",
  summary:
    "I'm a Computer Engineering student at Padre Conceicao College of Engineering, Goa, with a strong foundation in full-stack development. I've built several projects ranging from hotel management systems to AI-powered blogging platforms, and competed in multiple hackathons. I'm experienced in web development, REST APIs, and AI integration, with hands-on experience at Persistent Systems working with modern technologies like React, ASP.NET Core, and AI models.",
  avatarUrl: "/atharv.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "JavaScript", icon: Nodejs },
    { name: "C++", icon: Csharp },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MongoDB", icon: Postgresql },
    { name: "ASP.NET Core", icon: Typescript },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "atharvpednekar09@gmail.com",
    tel: "+91 9022279065",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/atharv446546454",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/atharvpednekar",
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Persistent Systems Limited",
      href: "https://www.persistentsystems.com",
      badges: [],
      location: "Remote",
      title: "Intern - Full Stack Developer",
      logoUrl: "/Persistent-Systems.png",
      start: "July 2025",
      end: "September 2025",
      description:
        "Built a full-stack AI Blog Platform powered by AI to generate, manage, and publish content. Developed React components for creating, editing, and displaying blog posts with seamless ASP.NET Core backend integration. Implemented advanced search, tagging, and filtering features to enhance content discovery. Integrated AI models for automated blog writing assistance and personalized content recommendations.",
    },
  ],
  education: [
    {
      school: "Padre Conceicao College of Engineering",
      href: "https://pccegoa.ac.in",
      degree: "Bachelor of Engineering in Computer Engineering",
      logoUrl: "/pcce.png",
      start: "2022",
      end: "2026",
    },
    {
      school: "St. Andrew's Higher Secondary School",
      href: "https://standrewsvasco.com",
      degree: "Class 12th (PCM)",
      logoUrl: "/standrews.png",
      start: "2020",
      end: "2022",
    },
    {
      school: "Deepvihar High School",
      href: "#",
      degree: "Class 10th",
      logoUrl: "/deepvihar.jpeg",
      start: "2019",
      end: "2020",
    },
  ],
  projects: [
    {
      title: "RoomEase – Hotel Management System",
      href: "#",
      dates: "2024 - 2025",
      active: false,
      description:
        "A web-based Hotel Management System featuring a dual login module for guests and admins. The system includes real-time room availability, booking management, staff control, and dynamic pricing for admins. Emphasized multi-user workflows and backend optimization to ensure efficient and seamless hotel operations.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "XAMPP"],
      links: [] as ProjectLink[],
      image: "",
      video: "",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      title: "Global News Portal",
      href: "#",
      dates: "2024",
      active: false,
      description:
        "A dynamic, real-time news platform providing the latest global updates on business, technology, sports, and entertainment. This project combines responsive design with efficient data fetching to deliver a seamless news experience across devices. Built with scalability and user engagement in mind.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      links: [] as ProjectLink[],
      image: "",
      video: "",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      title: "Bus-Booking-System",
      href: "#",
      dates: "2023",
      active: false,
      description:
        "A C++ console-based application for booking bus tickets. Allows users to select their destination, choose a bus, enter passenger details, and generate a ticket. The program saves the ticket information to a text file for future reference.",
      technologies: ["C", "C++"],
      links: [] as ProjectLink[],
      image: "",
      video: "",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
  ],
  hackathons: [
    {
      title: "Avishkar 2024 - Hackathon",
      dates: "2024",
      location: "Padre Conceicao College of Engineering, Goa",
      description:
        "Secured 2nd place in the Avishkar 2024 hackathon hosted at PCCE Goa. Developed an innovative solution that impressed the judges with its technical implementation and practical application.",
      image: "",
      win: "2nd Place",
      links: [] as HackathonLink[],
    },
    {
      title: "Quark 2023 - National Level Hackathon",
      dates: "March 2023",
      location: "BITS Pilani K K Birla Goa Campus",
      description:
        "Participated in an exhilarating 24-hour sprint, competing with top teams from across India. Developed a cutting-edge carpooling app integrating Reclaim Protocol for driver authenticity verification. Implemented exciting features such as live tracking and real-time ride posting to enhance user experience.",
      image: "",
      win: "4th Place",
      links: [] as HackathonLink[],
    },
    {
      title: "Infosys Springboard Internship",
      dates: "40 Days (~6 weeks)",
      location: "Infosys",
      description:
        "Completed an intensive 40-day internship program where I built a voice-based email assistant using machine learning models. Learned to develop ML models from scratch and implemented advanced natural language processing features to create an intelligent voice-controlled email management system.",
      image: "",
      links: [] as HackathonLink[],
    },
  ],
} as const;

import githubImg from "../assets/mygitimg.png";
import portfolioImg from "../assets/portfoliopage.png";
import yourcartimg from "../assets/yourcartimg.png";
import codelensimg from "../assets/codelensimg.png";

const content = {
  home: {
    name: "Shubham Jain",

    title1: "MERN STACK ",
    title2: "Developer",

    dscrp1: "I create stunning web experiences with",
    dscrp2: "modern technologies",
    dscrp3: "and",
    dscrp4: "innovative design",
  },

  about: {
    title1: "About",
    title2: "Me",

    leftHeading: "My Journey",

    leftPara:
      "I'm a Computer Science student and MERN Stack Developer passionate about building modern, scalable web applications. Alongside web development, I actively strengthen my problem-solving skills through Data Structures & Algorithms and continuously explore new technologies to grow as a software engineer. My goal is to create impactful digital solutions while constantly learning and improving every day.",

    qualities: [
      {
        id: 1,
        title: "Innovative",
        description:
          "Passionate about building creative and practical solutions that solve real-world problems.",
      },
      {
        id: 2,
        title: "Design Oriented",
        description:
          "Focused on crafting clean, responsive, and user-friendly interfaces with great user experience.",
      },
      {
        id: 3,
        title: "Clean Code",
        description:
          "Write readable, reusable, and maintainable code by following industry best practices.",
      },
      {
        id: 4,
        title: "Problem Solver",
        description:
          "Enjoy solving challenging DSA and development problems with efficient and optimized solutions.",
      },
    ],
  },

  skills: {
    title1: "My",
    title2: "Skills",
    title3: "Technologies I work with to bring ideas to Life",

    skills: [
      {
        id: 1,
        title: "Frontend Development",
        dscrp:
          "Building responsive & interactive user interfaces with modern frameworks",
        icon: "react",
        technology: ["HTML", "CSS", "React JS", "Tailwind CSS"],
      },
      {
        id: 2,
        title: "Backend Development",
        dscrp: "Creating robust server-side applications & RESTful APIs",
        icon: "server",
        technology: ["Node JS", "Express JS"],
      },
      {
        id: 3,
        title: "Database Management",
        dscrp:
          "Designing & optimizing databases for performance & scalability",
        icon: "database",
        technology: ["MongoDB", "MySQL"],
      },
      {
        id: 4,
        title: "Data Structures & Algorithms",
        dscrp:
          "Improving problem-solving skills using algorithms & data structures",
        icon: "code",
        technology: [
          "Arrays",
          "Strings",
          "Linked List",
          "Stack",
          "Queue",
          "Recursion",
          "Trees",
        ],
      },
      {
        id: 5,
        title: "Tools & Technologies",
        dscrp:
          "Working with industry-standard tools to enhance productivity",
        icon: "tools",
        technology: ["GitHub", "VS Code", "Vercel"],
      },
    ],
  },

  contact: {
    title1: "Get In",
    title2: "Touch",
    title3: "Have a project in mind or want to collaborate? Let's talk!",

    name: "Your Name",
    email: "Email Address",
    message: "Your Message",

     info: [
      {
        icon: "location",
        title: "Location",
        value: "Indore MadhyaPradesh, India",
      },
      {
        icon: "email",
        title: "Email",
        value: "shubhamjain8182@gmail.com",
      },
    ],
    
  },
  experience:{
    title1: "work",
    title2:"experience",

    items:[
      {
        role: "Frontend Developer Intern",
        company: "Empover I Tech Pvt. Ltd.",
        duration: "1st July- 24th July",
        description:"Developed responsive web applications using React.js, Tailwind CSS and Redux. Built reusable components, integrated REST APIs and collaborated with the development team."
      }
    ]
  },

  work: {
  title1: "My",
  title2: "Work",

  projects: [
    {
      id: 1,
      title: "YourCart",
      image: yourcartimg,
      description:
        "A responsive e-commerce platform with product browsing, search, category filtering, cart & wishlist management, and light/dark mode for a smooth shopping experience.",

      technologies: [
        "Reactjs",
        "Vite",
        "Tailwind CSS",
        "Redux ToolKit",
        "React Router",
        "Javascript",
        
      ],

      githubLink: "https://github.com/yourusername/github-clone",
    },

    {
      id: 2,
      title: "Portfolio Website",
      image: portfolioImg,
      description:
       "A modern developer portfolio that highlights my skills, projects, featuring reusable components, smooth animations, and an interactive contact form.",
      technologies: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Vite",
        "EmailJS",
      ],

      githubLink: "https://github.com/yourusername/portfolio",
    },


    {
      id: 3,
      title: "CodeLens AI ",
      image: codelensimg,
      description:
       "An intelligent code analysis tool that provides AI-powered feedback on bugs, code quality, complexity, and optimization suggestions to help developers write cleaner and more efficient code.",
      technologies: [
        "Reactjs",
        "nodejs",
        "expressjs",
        "MongoDB",
        "Gemini API",
        "Javascript",
        "Tailwind CSS",
      ],

      githubLink: "https://github.com/yourusername/portfolio",
    }
  ],
},

};

export default content;
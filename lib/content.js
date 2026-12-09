const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
  {
    name: "Blog",
    link: "/blog",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 4, suffix: "+", label: "Years of Experience" },
  { value: 5000, suffix: "+", label: "Users Reached" },
  { value: 10, suffix: "+", label: "Completed Projects" },
  { value: 3000, suffix: "+", label: "Daily Visitors on Apex" },
];

const logoIconsList = [
  { name: "Python", imgPath: "/images/logos/python.svg" },
  { name: "Next.js", imgPath: "/images/logos/nextdotjs.svg" },
  { name: "Node.js", imgPath: "/images/logos/nodedotjs.svg" },
  { name: "Git", imgPath: "/images/logos/git.svg" },
  { name: "Framer", imgPath: "/images/logos/framer.svg" },
  { name: "Hono", imgPath: "/images/logos/hono.svg" },
  { name: "C++", imgPath: "/images/logos/cplusplus.svg" },
  { name: "TypeScript", imgPath: "/images/logos/typescript.svg" },
  { name: "JavaScript", imgPath: "/images/logos/javascript.svg" },
  { name: "Rust", imgPath: "/images/logos/rust.svg" },
  { name: "React", imgPath: "/images/logos/react.svg" },
  { name: "PyTorch", imgPath: "/images/logos/pytorch.svg" },
  { name: "Three.js", imgPath: "/images/logos/threedotjs.svg" },
  { name: "Tailwind CSS", imgPath: "/images/logos/tailwindcss.svg" },
  { name: "MongoDB", imgPath: "/images/logos/mongodb.svg" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React / Next.js Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Node.js Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "PyTorch Developer",
    imgPath: "/images/logos/pytorch.svg",
  },
  {
    name: "Git & Full-Stack Workflow",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React / Next.js Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Node.js Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "PyTorch Developer",
    custom: "pytorch",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Git & Full-Stack Workflow",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Mentor built Apex from the ground up into an education platform serving thousands of learners daily. His full-stack ownership — from Next.js frontend to Node.js APIs — was invaluable.",
    imgPath: "/images/apex-education.png",
    images: [
      "/images/apex-education.png",
      "/images/opay-schollar.jpg",
      "/images/senap-whatsapp-agent.png",
      "/images/unet-architecture.png",
    ],
    logoPath: "/images/logo1.png",
    title: "Senior Full-Stack & AI Developer: 2026 Highlights",
    date: "2026 - Present",
    responsibilities: [
      "Apex education platform: serving 3,000 daily learners with Next.js and Node.js.",
      "Opay Scholar Hackathon: fake-drug detection engine on WhatsApp.",
      "Senap: WhatsApp-based agent.",
      "comma.ai video compression challenge: dashcam compression.",
      "3D U-Net volumetric segmentation model for medical imaging.",
      "Oled Studio: realtime Nigerian-accented voice generation.",
      "IT Director (Intern), Calabar Women and Children Hospital: hospital IT systems and support.",
    ],
  },
  {
    review:
      "Mentor's work on Agent With Me turned a fully manual rental process into a completely digital application. He approaches product problems with real ownership.",
    imgPath: "/images/stefie.png",
    images: ["/images/stefie.png", "/images/agent-with-me.png"],
    logoPath: "/images/logo2.png",
    title: "Software Engineer: 2025 Highlights",
    date: "2025",
    responsibilities: [
      "Software Engineer at Quest Digital: building and shipping production software.",
      "Stefie AI: realtime conference translation engine built with Python and React.",
      "Designed and built a programming language.",
      "Agent With Me: fully digital rental application serving 100+ users.",
      "React/Node.js rentals backend with database-backed bookings.",
      "Streaming APIs, WebSockets and Three.js visualizations for realtime feedback.",
    ],
  },
  {
    review: "",
    imgPath: "/images/unical-logo.jpg",
    images: ["/images/unical-logo.jpg", "/images/neural-network-2.jpg"],
    logoPath: "/images/unical-logo.jpg",
    title: "BSc Computer Science, University of Calabar",
    date: "2024 - Present",
    responsibilities: [
      "Admitted to study Computer Science (2024).",
      "Built a neural network from scratch.",
    ],
  },
  {
    review: "",
    imgPath: "/images/freecodecamp.svg",
    images: [
      "/images/freecodecamp.svg",
      "/images/youtube.svg",
      "/images/coursera.svg",
    ],
    logoPath: "/images/logo1.png",
    title: "Started programming",
    date: "2023",
    responsibilities: [
      "Started learning to code with freeCodeCamp.",
      "Followed YouTube tutorials to build first projects.",
      "Took Coursera courses for structured foundations.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Mentor. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Jude Irom",
    mentions: "@judeirom",
    url: "https://judeirom.me/",
    review:
      "Working with him has been a great experience. He's dedicated, creative, and genuinely passionate about what he does. Beyond his technical skills, his problem-solving mindset and attention to detail make him stand out. I'd gladly recommend him to anyone looking for a reliable tech professional.",
    imgPath: "/images/jude-irom.png",
  },
  {
    name: "Samuel",
    mentions: "@samuel",
    review:
      "Mentor is someone you can trust with your project. He listened to what I wanted, gave good ideas, and made sure everything was perfect before delivering. He communicates well and is very easy to work with. I am proud of the final result.",
    imgPath: "/images/samuel.jpg",
  },
  {
    name: "Samuel Ayiba",
    mentions: "",
    url: "https://ayiba.dev",
    review:
      "Mentor is a talented and dedicated developer. I've had the opportunity to interact with him and I'm impressed by his creativity, problem-solving skills, and commitment to building useful solutions. I highly recommend him.",
    imgPath: "/images/person.png",
  },
  {
    name: "Franklyn",
    mentions: "",
    url: "https://github.com/Magic-Fing3r",
    review:
      "Mentor, as his name states has been a mentor to all he's come across. He's good at what he does and he's a very good and reliable guy. It's always a pleasure working with him.",
    imgPath: "/images/franklyn.jpg",
  },
  {
    name: "Gideon Monkom Bissong",
    mentions: "@Gideon925",
    url: "https://github.com/Gideon925",
    review:
      "I have had the privilege of knowing Mentor for the past three years. He is an exceptionally dedicated, hardworking, and ambitious individual with a genuine passion for technology. He is not just someone who possesses technical knowledge; he is someone with the curiosity to keep growing, the intelligence to approach challenges thoughtfully, and the determination to turn ideas into practical solutions. I confidently recommend him to any organisation seeking a dedicated, capable technology professional.",
    imgPath: "/images/gideon.jpg",
  },
  {
    name: "Emmanuel Atu",
    mentions: "",
    url: "https://emmanuelatu.github.io/",
    review:
      "I have had the pleasure of knowing Chibuzo, and one thing I can confidently say about him is that he is a talented and dedicated programmer. I genuinely admire his abilities as a programmer, and I have no doubt that he has a bright future ahead of him in the tech industry. I highly recommend him to anyone looking for a skilled, passionate, and dedicated developer.",
    imgPath: "/images/emmanuel-atu.jpg",
  },
];

const socialImgs = [
  {
    name: "github",
    imgPath: "/images/insta.png",
    url: "https://github.com/kenmentor",
  },
  {
    name: "email",
    imgPath: "/images/fb.png",
    url: "mailto:mentorchibuzo@gmail.com",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
      url: "https://x.com/mentorchibuzo",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    url: "https://www.linkedin.com/in/mentor-chibuzo-865835320/",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};

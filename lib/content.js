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
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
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
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Mentor was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Mentor was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Mentor's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Mentor is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Mentor was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Mentor’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Mentor was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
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
    name: "Frankline",
    mentions: "",
    review:
      "Mentor, as his name states has been a mentor to all he's come across. He's good at what he does and he's a very good and reliable guy. It's always a pleasure working with him.",
    imgPath: "/images/frankline.jpg",
  },
  {
    name: "Gideon Monkom Bissong",
    mentions: "",
    review:
      "I have had the privilege of knowing Mentor for the past three years. He is an exceptionally dedicated, hardworking, and ambitious individual with a genuine passion for technology. He is not just someone who possesses technical knowledge; he is someone with the curiosity to keep growing, the intelligence to approach challenges thoughtfully, and the determination to turn ideas into practical solutions. I confidently recommend him to any organisation seeking a dedicated, capable technology professional.",
    imgPath: "/images/gideon.jpg",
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

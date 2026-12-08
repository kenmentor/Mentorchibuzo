export const FILTERS = ["All", "Frontend", "AI", "Hardware"];

// Image-only wall. Text lives only in the hover / focus overlay.
// Managed from Admin → Content when stored in Mongo (key: "projects").
//
// `h` MUST be the true height at 600px wide (600 * naturalH / naturalW).
// It reserves the tile's space before the image loads, so wrong values
// cause visible layout jump. Measure with any image viewer before editing.
export const DEFAULT_PROJECTS = [
  {
    id: "apex",
    src: "https://res.cloudinary.com/ddbgv75bn/image/upload/v1796737491/mentorchibuzo/-project1.png", // 1474x1243
    title: "Apex — education platform",
    detail: "React • Next.js • 3k daily visitors",
    category: "Frontend",
    h: 506,
  },
  {
    id: "agent",
    src: "https://res.cloudinary.com/ddbgv75bn/image/upload/v1796737492/mentorchibuzo/-project2.png", // 824x645
    title: "Agent With Me — rental app",
    detail: "React • Node • 100+ users",
    category: "Frontend",
    h: 470,
  },
  {
    id: "stefie",
    src: "https://res.cloudinary.com/ddbgv75bn/image/upload/v1796737494/mentorchibuzo/-project3.png", // 824x645
    title: "Stefie AI — live translation",
    detail: "Python • WebSockets",
    category: "AI",
    h: 470,
  },
  {
    id: "oled",
    // TODO: swap in the real screenshot — upload a ~1200px-wide file
    // (Admin image upload or Cloudinary) and change src below, keeping h
    // at its true 600px-wide height. Until then this ships the 50x50 icon.
    src: "https://res.cloudinary.com/ddbgv75bn/image/upload/v1796737448/mentorchibuzo/-devices.png", // 50x50
    title: "Oled Studio — accented voice",
    detail: "Python • Three.js",
    category: "AI",
    h: 600,
  },
  {
    id: "wall-1",
    src: "https://picsum.photos/seed/mentor-hw1/600/750",
    title: "Sentinel — sensor fleet",
    detail: "Hardware • ESP32 • MQTT",
    category: "Hardware",
    h: 750,
  },
  {
    id: "wall-2",
    src: "https://picsum.photos/seed/mentor-fe1/600/420",
    title: "Portfolio 3D kit",
    detail: "Frontend • Three.js • GSAP",
    category: "Frontend",
    h: 420,
  },
  {
    id: "wall-3",
    src: "https://picsum.photos/seed/mentor-ai1/600/600",
    title: "PromptLab — eval runs",
    detail: "AI • LangChain • React",
    category: "AI",
    h: 600,
  },
  {
    id: "wall-4",
    src: "https://picsum.photos/seed/mentor-hw2/600/480",
    title: "CircuitForge — board explorer",
    detail: "Hardware • WebGL • KiCad",
    category: "Hardware",
    h: 480,
  },
  {
    id: "wall-5",
    src: "https://picsum.photos/seed/mentor-ai2/600/720",
    title: "Voice stack — realtime",
    detail: "AI • Streaming • WebRTC",
    category: "AI",
    h: 720,
  },
  {
    id: "wall-6",
    src: "https://picsum.photos/seed/mentor-fe2/600/500",
    title: "Storefront — headless",
    detail: "Frontend • Vite • Stripe",
    category: "Frontend",
    h: 500,
  },
  {
    id: "wall-7",
    src: "https://picsum.photos/seed/mentor-hw3/600/640",
    title: "Arm console — joint control",
    detail: "Hardware • WebSerial • ROS",
    category: "Hardware",
    h: 640,
  },
  {
    id: "wall-8",
    src: "https://picsum.photos/seed/mentor-mix1/600/400",
    title: "Dashboard system",
    detail: "Frontend • AI • Hardware",
    category: "AI",
    h: 400,
  },
];

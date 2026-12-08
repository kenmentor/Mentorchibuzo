export const FILTERS = ["All", "Frontend", "AI"];

// Image-only wall. Text lives only in the hover / focus overlay.
// Managed from Admin → Content when stored in Mongo (key: "projects").
//
// `h` MUST be the true height at 600px wide (600 * naturalH / naturalW).
// It reserves the tile's space before the image loads, so wrong values
// cause visible layout jump. Measure with any image viewer before editing.
export const DEFAULT_PROJECTS = [
  {
    id: "apex",
    src: "/images/apex-education.png", // 765x927
    title: "Apex — education platform",
    detail: "React • Next.js • 3k daily visitors",
    category: "Frontend",
    h: 727,
  },
  {
    id: "agent",
    src: "/images/agent-with-me.png", // 1891x1047
    title: "Agent With Me — rental app",
    detail: "React • Node • 100+ users",
    category: "Frontend",
    h: 332,
  },
  {
    id: "stefie",
    src: "/images/project3.png", // 824x645
    title: "Stefie AI — live translation",
    detail: "Python • WebSockets",
    category: "AI",
    h: 470,
  },
  {
    id: "oled",
    src: "/images/oled-studio.png", // 1887x881
    title: "Oled Studio — accented voice",
    detail: "Python • Three.js",
    category: "AI",
    h: 280,
  },
  {
    id: "senap",
    src: "/images/senap-whatsapp-agent.png", // 1901x927
    title: "Senap — WhatsApp agent",
    detail: "AI • Chatbots • WhatsApp",
    category: "AI",
    h: 293,
  },
  {
    id: "self-driving",
    src: "/images/self-driving-car.jpg", // 567x352
    title: "Self-driving car",
    detail: "AI • Computer Vision • Udacity",
    category: "AI",
    h: 372,
  },
  {
    id: "unet",
    src: "/images/unet-architecture.png", // 850x398
    title: "3D U-Net — volumetric segmentation",
    detail: "AI • Medical imaging",
    category: "AI",
    h: 281,
  },
  {
    id: "comma",
    src: "/images/comma-logo.png", // 447x447
    title: "Comma",
    detail: "Brand • Identity",
    category: "Frontend",
    h: 600,
  },
];

export const FILTERS = ["All", "Fullstack", "AI"];

// Image-only wall. Text lives only in the hover / focus overlay.
// Managed from Admin → Content when stored in Mongo (key: "projects").
//
// `h` MUST be the true height at 600px wide (600 * naturalH / naturalW).
// It reserves the tile's space before the image loads, so wrong values
// cause visible layout jump. Measure with any image viewer before editing.
//
// ORDER MATTERS: tiles flow round-robin into 3 columns (1st, 4th, 7th, 10th
// → col 1; 2nd, 5th, 8th → col 2; 3rd, 6th, 9th → col 3). This order keeps
// the columns near-even (~1310 / ~1420 / ~1480) so no column ends stubby.
export const DEFAULT_PROJECTS = [
  {
    id: "stefie",
    src: "/images/stefie.png", // 1917x926
    title: "Stefie AI: live translation",
    detail: "Python • WebSockets",
    category: "AI",
    h: 290,
  },
  {
    id: "apex",
    src: "/images/apex-education.png", // 765x927
    title: "Apex: education platform",
    detail: "React • Next.js • 3k daily visitors",
    category: "Fullstack",
    h: 727,
  },
  {
    id: "opay",
    src: "/images/opay-schollar.jpg", // 512x512
    title: "Opay Scholar Hackathon (Fake-drug detection engine)",
    detail: "AI • WhatsApp • Verification",
    category: "AI",
    h: 600,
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
    id: "neural-net",
    src: "/images/neural-network-2.jpg", // 547x365
    title: "Neural network from scratch",
    detail: "AI • Built from scratch",
    category: "AI",
    h: 400,
  },
  {
    id: "comma",
    src: "/images/comma-logo.png", // 447x447
    title: "comma video compression challenge",
    detail: "AI • Dashcam • comma.ai",
    category: "AI",
    h: 600,
  },
  {
    id: "agent",
    src: "/images/agent-with-me.png", // 1895x1043
    title: "Agent With Me: rental app",
    detail: "React • Node • 100+ users",
    category: "Fullstack",
    h: 330,
  },
  {
    id: "senap",
    src: "/images/senap-whatsapp-agent.png", // 1901x927
    title: "Senap: WhatsApp agent",
    detail: "AI • Chatbots • WhatsApp",
    category: "AI",
    h: 293,
  },
  {
    id: "unet",
    src: "/images/unet-architecture.png", // 850x398
    title: "3D U-Net: volumetric segmentation",
    detail: "AI • Medical imaging",
    category: "AI",
    h: 281,
  },
  {
    id: "oled",
    src: "/images/oled-studio.png", // 1737x922
    title: "Oled Studio: accented voice",
    detail: "Python • Three.js",
    category: "AI",
    h: 319,
  },
];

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
];

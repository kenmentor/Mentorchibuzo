import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/sections/Footer";
import Tracker from "../components/Tracker";
import AdminShortcut from "../components/AdminShortcut";
import { getSection } from "../lib/site";

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const TITLE = "Mentor Chibuzo: Full-Stack Developer Portfolio";
const DESCRIPTION =
  "Mentor Chibuzo is a full-stack developer building AI products, realtime systems, and frontend experiences. Explore projects, experience, and the blog.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: "%s: Mentor Chibuzo",
  },
  description: DESCRIPTION,
  keywords: [
    "Mentor Chibuzo",
    "full-stack developer",
    "Next.js developer",
    "React developer",
    "AI engineer",
    "machine learning",
    "3D U-Net",
    "realtime systems",
    "portfolio",
    "Nigeria",
  ],
  authors: [{ name: "Mentor Chibuzo" }],
  creator: "Mentor Chibuzo",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description:
      "AI products, realtime systems, and frontend experiences, plus a blog on shipping them.",
    url: "/",
    siteName: "Mentor Chibuzo",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/stefie.png",
        width: 1917,
        height: 926,
        alt: "Mentor Chibuzo: AI, realtime systems and frontend work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "AI products, realtime systems, and frontend experiences.",
    images: ["/images/stefie.png"],
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Mentor Chibuzo",
      url: SITE,
      jobTitle: "Full-Stack Developer",
      knowsAbout: [
        "Next.js",
        "React",
        "Node.js",
        "Python",
        "Artificial Intelligence",
        "Machine Learning",
        "3D Web Experiences",
      ],
    },
    {
      "@type": "WebSite",
      name: "Mentor Chibuzo",
      url: SITE,
    },
  ],
};

const FallbackFooter = async () => {
  let socials;
  try {
    socials = await getSection("socialImgs");
  } catch {
    socials = undefined;
  }
  return <Footer items={socials} />;
};

const RootLayout = ({ children }) => (
  <html lang="en">
    <head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </head>
    <body>
      <NavBar />
      <main>{children}</main>
      <FallbackFooter />
      <Tracker />
      <AdminShortcut />
    </body>
  </html>
);

export default RootLayout;

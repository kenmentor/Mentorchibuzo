import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/sections/Footer";
import Tracker from "../components/Tracker";
import AdminShortcut from "../components/AdminShortcut";
import { getSection } from "../lib/site";

export const metadata = {
  title: "Mentor Chibuzo — Full-Stack Developer Portfolio",
  description:
    "Mentor Chibuzo — Full-Stack Developer building AI products, hardware dashboards, and frontend experiences. Projects, experience, and blog.",
  openGraph: {
    title: "Mentor Chibuzo — Full-Stack Developer Portfolio",
    description:
      "AI products, hardware dashboards, and frontend experiences — plus a blog on shipping them.",
    type: "website",
    images: ["/images/hero-portrait.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentor Chibuzo — Full-Stack Developer Portfolio",
    description:
      "AI products, hardware dashboards, and frontend experiences.",
  },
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

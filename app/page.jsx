import Hero from "../components/sections/Hero";
import ShowcaseSection from "../components/sections/ShowcaseSection";
import LogoShowcase from "../components/sections/LogoShowcase";
import FeatureCards from "../components/sections/FeatureCards";
import Experience from "../components/sections/Experience";
import TechStack from "../components/sections/TechStack";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";
import { getSection } from "../lib/site";

const HomePage = async () => {
  const [projects, expCards, testimonials, techStackIcons, abilities, counterItems] =
    await Promise.all([
      getSection("projects"),
      getSection("expCards"),
      getSection("testimonials"),
      getSection("techStackIcons"),
      getSection("abilities"),
      getSection("counterItems"),
    ]);

  return (
    <>
      <Hero />
      <ShowcaseSection items={projects} />
      <LogoShowcase />
      <FeatureCards items={abilities} />
      <Experience cards={expCards} />
      <TechStack icons={techStackIcons} />
      <Testimonials items={testimonials} />
      <Contact />
    </>
  );
};

export default HomePage;

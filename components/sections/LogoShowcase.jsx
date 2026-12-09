import { logoIconsList } from "../../lib/content";

const LogoIcon = ({ icon }) => {
  return (
    <div className="flex-none flex-center marquee-item">
      <img src={icon.imgPath} alt={icon.name} />
    </div>
  );
};

const LogoShowcase = () => (
  <div className="md:my-20 my-10 relative">
    <div className="gradient-edge" />
    <div className="gradient-edge" />

    <div className="marquee h-52">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-5 pr-5 md:gap-12 md:pr-12"
          >
            {logoIconsList.map((icon, index) => (
              <LogoIcon key={index} icon={icon} />
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default LogoShowcase;




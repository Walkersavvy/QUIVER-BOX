import { RiTwitterXLine } from 'react-icons/ri';
import { FiLinkedin, FiGithub } from 'react-icons/fi';
import { FaDiscord, FaLongArrowAltDown } from "react-icons/fa";

const Hero = () => {

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl text-center flex flex-col gap-2 sm:gap-3">
        <div className="flex items-center justify-center gap-1 sm:gap-3">
          <div className="relative w-32 h-32">
              <img
                src="/profile.jpg"
                alt="Collins Uchenna"
                className="rounded-full object-cover border-2 border-white/20 shadow-2xl"
              />
          </div>
          <div className="flex flex-col items-center gap-1">
            <h1 className="text-2xl md:text-5xl font-bold text-white tracking-tight">
              Collins Uchenna I.
            </h1>
            <p className="text-xs md:text-[14px] text-gray-300">
              Project Manager & Digital Operational Strategist
            </p>
          </div>
        </div>

        <p className="text-[12px] sm:text-md text-gray-400 max-w-2xl leading-relaxed px-4">
          Leading distributed teams across the UK, US, and Nigeria, specializing in
          building scalable systems, mentoring talent, and driving compliance
          across sustainable carbon supply chains.
        </p>

        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex gap-8 items-center mt-2">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://x.com/_Hydrochloric"
              className="cursor-pointer"
            >
              <RiTwitterXLine
                className={`h-5 w-5 text-white/70 hover:text-white`}
              />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/collins-uchenna-i-9a640819a/"
              className="cursor-pointer"
            >
              <FiLinkedin
                className={`h-5 w-5 text-white/70 hover:text-white`}
              />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/Walkersavvy"
              className="cursor-pointer"
            >
              <FiGithub className={`h-5 w-5 text-white/70 hover:text-white`} />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="#walkersavvy"
              className="cursor-pointer"
            >
              <FaDiscord
                className={`h-5 w-5  text-white/70 hover:text-white`}
              />
            </a>
          </div>
          <a
            href="#about"
            className="inline-flex items-center justify-center gap-2 border glass-card rounded-full text-white font-medium px-5 py-1 hover:scale-105 transition-transform"
          >
            Learn More
           <FaLongArrowAltDown/>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

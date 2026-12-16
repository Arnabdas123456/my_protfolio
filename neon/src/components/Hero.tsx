import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import viceSkyline from "@/assets/vice-skyline.jpg";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const texts = [
    "CODE YOUR OWN WORLD.",
    "Code. Create. Innovate.",
    "Building the Future",
    "Let's collaborate together"
  ];

  useEffect(() => {
    const currentText = texts[currentIndex];

    if (displayText.length < currentText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setDisplayText("");
        setCurrentIndex((prev) => (prev + 1) % texts.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [displayText, currentIndex]);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Arnab%20Das_CSE_2027.pdf';
    link.download = 'Arnab Das_CSE_2027.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-20">
      {/* Full-screen Vice City sunset skyline backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={viceSkyline}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center opacity-100 brightness-110 saturate-125 will-change-transform motion-safe:animate-slow-pan"
        />
        {/* Light atmospheric vignette keeping palms, skyline, and sunset vibrant */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/35 via-transparent to-dark-bg/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,4,20,0.42)_0%,transparent_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-vice-purple/20 via-transparent to-vice-orange/15 mix-blend-screen" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-5">
        {/* Cinematic Vice City kicker badge */}
        <div className="inline-flex items-center justify-center max-w-full px-5 sm:px-6 py-2.5 mb-8 rounded-2xl sm:rounded-full bg-dark-bg/65 backdrop-blur-md border border-white/25 shadow-xl min-h-[2.75rem]">
          <span className="text-xs sm:text-sm uppercase tracking-[0.14em] sm:tracking-[0.24em] font-semibold text-vice-turquoise text-center leading-snug break-words">
            {displayText || "\u00A0"}
          </span>
        </div>

        {/* Monumental editorial hero title */}
        <h1 className="text-5xl sm:text-8xl md:text-9xl font-display uppercase tracking-[0.06em] mb-5 leading-[0.92] drop-shadow-[0_8px_32px_rgba(0,0,0,0.88)]">
          <span className="text-white block sm:inline">Welcome to </span>
          <span className="vice-gradient-text">NEON COAST</span>
        </h1>

        <div className="mb-6">
          <p className="inline-block px-4 py-1.5 rounded-full bg-dark-bg/55 backdrop-blur-sm border border-white/15 text-xs sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.24em] font-semibold text-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            ARNAB DAS &bull; Full-Stack Developer | AI/ML Enthusiast
          </p>
        </div>

        <p className="text-base sm:text-xl md:text-2xl text-white mb-11 font-sans font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)]">
          Crafting digital experiences with code, creativity, and cutting-edge technology.
          CODE YOUR OWN WORLD.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="neon" size="lg" onClick={scrollToAbout} className="w-full sm:w-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
            Explore My Work
          </Button>
          <Button variant="electric" size="lg" onClick={downloadCV} className="w-full sm:w-auto bg-dark-bg/85 border-2 border-vice-turquoise">
            Download Resume
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 motion-safe:animate-bounce p-2.5 rounded-full border border-white/25 bg-dark-bg/60 backdrop-blur-md hover:border-vice-turquoise transition-colors"
      >
        <ChevronDown className="text-vice-turquoise w-5 h-5" />
      </button>
    </section>
  );
};
export default Hero;

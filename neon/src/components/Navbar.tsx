import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const audioSrc = encodeURI(
    "/mp3/edit audio - flower in a hurricane (justice, tame impala, sza, king gizzard & the lizard wizard).mp3"
  );

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.src = audioSrc;
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioSrc]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMusic = async () => {
    if (audioRef.current) {
      try {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch (error) {
        console.error("Error playing audio:", error);
        audioRef.current.src = audioSrc;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (fallbackError) {
          console.error("Fallback audio also failed:", fallbackError);
        }
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/75 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand */}
          <button
            onClick={() => scrollToSection("#home")}
            className="flex-shrink-0 text-left focus:outline-none"
          >
            <span className="text-2xl sm:text-4xl font-display tracking-[0.14em] uppercase vice-gradient-text drop-shadow-[0_4px_16px_rgba(251,63,161,0.35)]">
              NEON COAST
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="relative px-4 py-2 text-xs uppercase tracking-[0.22em] font-semibold text-white/80 hover:text-white transition-colors duration-300 group"
              >
                <span>{item.name}</span>
                <span className="absolute bottom-0.5 left-4 right-4 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise rounded-full" />
              </button>
            ))}
          </div>

          {/* Music Player & Mobile Menu Button */}
          <div className="flex items-center space-x-3">
            <Button
              variant="neon"
              size="sm"
              onClick={toggleMusic}
              className="flex"
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>Music</span>
            </Button>

            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-vice-pink"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-5">
            <div className="px-4 pt-3 pb-4 space-y-1.5 border-t border-white/10 bg-dark-console/95 rounded-2xl backdrop-blur-xl shadow-2xl">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white/90 hover:text-vice-turquoise hover:bg-white/5 block px-3 py-2.5 rounded-xl text-sm uppercase tracking-[0.2em] font-semibold transition-colors duration-200 w-full text-left"
                >
                  {item.name}
                </button>
              ))}
              <Button
                variant="neon"
                size="sm"
                onClick={toggleMusic}
                className="mt-3 w-full"
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>Music</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;

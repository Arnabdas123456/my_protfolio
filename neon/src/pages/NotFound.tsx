import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-animated px-4">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-vice-pink/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-vice-turquoise/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 vice-card rounded-3xl p-10 sm:p-14 text-center max-w-md w-full border-white/15">
        <h1 className="text-7xl sm:text-8xl font-display tracking-wider vice-gradient-text mb-3">
          404
        </h1>
        <p className="text-lg sm:text-xl text-foreground/85 font-sans mb-8">
          Oops! Page not found
        </p>
        <Button variant="neon" size="lg" asChild>
          <a href="/">
            Return to Home
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;

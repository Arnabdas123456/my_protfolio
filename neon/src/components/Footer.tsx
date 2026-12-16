const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-5 relative bg-dark-bg border-t border-white/10">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise opacity-70" />
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-center sm:text-left">
          <span className="text-2xl font-display tracking-[0.16em] uppercase vice-gradient-text">
            NEON COAST
          </span>
          <span className="text-xs uppercase tracking-[0.22em] text-vice-turquoise/80 font-semibold">
            CODE YOUR OWN WORLD.
          </span>
        </div>
        <p className="text-white/65 font-sans text-sm text-center">
          © {currentYear} NEON COAST. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

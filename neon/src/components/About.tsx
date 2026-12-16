import profileImage from "@/assets/Me.png";

const About = () => {
  const roles = ["Full-Stack Developer", "AI/ML Enthusiast"];

  const skillGroups = [
    { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java"] },
    { label: "Libraries", items: ["React", "Pandas", "Numpy", "Matplotlib"] },
    { label: "Frameworks", items: ["Flask", "Express.js", "Next.js"] },
    { label: "Databases", items: ["MongoDB", "SQL", "PostgreSQL"] },
    { label: "AI & Generative AI", items: ["Prompt Engineering", "MCP", "AI Tools", "LLM Fundamentals"] },
  ];

  return (
    <section id="about" className="py-28 px-5 sm:px-8 relative overflow-hidden bg-dark-bg">
      {/* Ambient Vice City twilight atmosphere */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-vice-pink/35 to-transparent" />
      <div className="absolute top-20 right-0 w-[30rem] h-[30rem] bg-[radial-gradient(circle,hsl(328_96%_62%/0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[28rem] h-[28rem] bg-[radial-gradient(circle,hsl(176_86%_50%/0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="w-20 h-1 mx-auto mb-5 rounded-full bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise" />
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider vice-gradient-text">
            About
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Editorial Biography, Skills, Mission & Status */}
          <div className="lg:col-span-7 space-y-6">
            <div className="vice-card rounded-3xl p-7 sm:p-9 border-white/15">
              <h3 className="text-4xl sm:text-5xl font-display uppercase tracking-wider text-white mb-3">
                ARNAB DAS
              </h3>
              <p className="text-base sm:text-lg text-vice-turquoise font-medium mb-5">
                Creating digital experiences that matter
              </p>

              <div className="flex flex-wrap gap-2.5 mb-7">
                {roles.map((role) => (
                  <span
                    key={role}
                    className="px-3.5 py-1.5 text-xs uppercase tracking-widest font-semibold rounded-full bg-gradient-to-r from-vice-orange/15 via-vice-pink/15 to-vice-purple/15 text-white border border-vice-pink/30"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-5 border-t border-white/10">
                {skillGroups.map((group) => (
                  <div
                    key={group.label}
                    className={`space-y-2 ${group.label === "AI & Generative AI" ? "sm:col-span-2" : ""}`}
                  >
                    <div className="text-[11px] uppercase tracking-[0.2em] font-semibold text-vice-orange">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 text-xs font-sans font-medium bg-white/5 text-white/90 rounded-lg border border-white/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="vice-card rounded-2xl p-6 border-t-2 border-t-vice-orange">
                <h3 className="text-2xl font-display tracking-wider uppercase text-vice-orange mb-2">
                  Current Mission
                </h3>
                <p className="text-white/80 font-sans text-sm leading-relaxed">
                  I architect secure and scalable web applications. I write clean code focused on user experience.
                </p>
              </div>

              <div className="vice-card rounded-2xl p-6 border-t-2 border-t-vice-turquoise flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-display tracking-wider uppercase text-vice-turquoise mb-3">
                    Active Status
                  </h3>
                  <div className="flex items-start space-x-3">
                    <div className="w-2.5 h-2.5 mt-1.5 shrink-0 bg-vice-turquoise rounded-full animate-pulse shadow-electric"></div>
                    <span className="text-white/90 font-sans text-sm leading-relaxed">
                      open to new opportunities in development and offensive security
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Exact Existing Profile Image in Cinematic Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-vice-orange via-vice-pink to-vice-turquoise opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative aspect-[4/5] w-full rounded-[1.75rem] overflow-hidden border border-white/25 bg-dark-console shadow-2xl">
                <img
                  src={profileImage}
                  alt="Developer Profile"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-vice-purple/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;

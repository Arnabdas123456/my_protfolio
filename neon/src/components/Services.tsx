import { Code, Database, Globe, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Modern React applications with TypeScript, responsive design, and cutting-edge UI/UX",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js"]
    },

    {
      icon: Database,
      title: "Backend Development",
      description: "Scalable server architectures, APIs, and database design for robust applications",
      technologies: ["Node.js", "Express", "MongoDB", "PostgreSQL"]
    },

    {
      icon: BarChart,
      title: "Data Analysis",
      description: "Transforming raw data into actionable insights using statistical methods, visualization, and reporting",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Excel", "SQL"]
    },

    {
      icon: Globe,
      title: "Full-Stack Solutions",
      description: "End-to-end web applications from concept to deployment with modern tech stacks",
      technologies: ["MERN", "REST APIs"]
    }
  ];

  return (
    <section id="services" className="py-28 px-5 sm:px-8 relative overflow-hidden bg-dark-darker">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-vice-orange/40 to-transparent" />
      <div className="absolute top-1/4 -left-28 w-[28rem] h-[28rem] bg-[radial-gradient(circle,hsl(274_82%_62%/0.14)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-28 w-[28rem] h-[28rem] bg-[radial-gradient(circle,hsl(22_96%_58%/0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="w-20 h-1 mx-auto mb-5 rounded-full bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise" />
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider mb-4 vice-gradient-text">
            Services
          </h2>
          <p className="text-white/75 font-sans text-base md:text-xl max-w-2xl mx-auto">
            Comprehensive development services to bring your digital vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="relative rounded-3xl p-7 sm:p-8 bg-gradient-to-br from-dark-console/95 via-dark-console/80 to-vice-purple/15 border border-white/10 transition-all duration-300 group hover:border-vice-pink/50 hover:shadow-neon hover:-translate-y-2 overflow-hidden flex flex-col justify-between"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-vice-orange/25 via-vice-pink/25 to-vice-purple/25 border border-white/15 group-hover:scale-105 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-vice-pink group-hover:text-vice-turquoise transition-colors duration-300" />
                  </div>
                  <span className="font-display text-3xl tracking-wider text-white/15 group-hover:text-vice-orange/50 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-3xl font-display tracking-wide uppercase text-white mb-3 group-hover:text-vice-turquoise transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-white/75 mb-6 font-sans text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-[0.2em] text-vice-orange font-semibold">
                  Technologies:
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-sans font-medium bg-white/5 text-white/90 rounded-full border border-white/10 group-hover:border-vice-turquoise/40 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-vice-pink/5 via-transparent to-vice-turquoise/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="vice-card rounded-3xl p-8 sm:p-10 inline-block max-w-xl w-full border-white/15">
            <p className="text-white/90 font-sans text-lg mb-6">
              Ready to start your next project?
            </p>
            <Button
              variant="neon"
              size="lg"
              onClick={() => {
                const contactSection = document.querySelector("#contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Let's Build Something Amazing
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

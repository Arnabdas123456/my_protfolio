import { useState, useEffect } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import vicePalmSunset from "@/assets/vice-palm-sunset.jpg";
import viceOceanDrive from "@/assets/vice-ocean-drive.jpg";
import viceCausewayDusk from "@/assets/vice-causeway-dusk.jpg";
import viceSkyline from "@/assets/vice-skyline.jpg";
import viceMiamiSunset from "@/assets/vice-miami-sunset.jpg";

interface Project {
  id: number;
  title: string;
  tagline?: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  github: string;
  demo?: string;
  npm?: string;
  githubLabel?: string;
  demoLabel?: string;
  npmLabel?: string;
  status: string;
  backdrop: string;
  spanClass: string;
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const projects: Project[] = [
    {
      id: 1,
      title: "Seamless Legal Support for India Powered by AI",
      shortDescription: "Full Stack Legal Support website with AI integration",
      fullDescription: "A full-stack AI-driven legal assistance platform that helps users draft, review, and manage legal documents, connect with lawyers, track case updates like new case for studies, and get instant query resolution through an AI chatbot. Built with Next.js and TypeScript for a performant, type-safe UX, it features secure authentication, AI-assisted document generation, e-signing, role-based dashboards, chatbot guidance, and real-time notifications. Deployed on AWS and cloudinary for scalability and reliability.",
      technologies: ["Next.js", "TypeScript", "Neon DB", "Cloudinary", "AWS", "Google API"],
      github: "https://github.com/Arnabdas123456/HexaLaw.git",
      demo: "https://justiceia-ai.netlify.app/",
      status: "Production",
      backdrop: vicePalmSunset,
      spanClass: "md:col-span-7 min-h-[24rem]"
    },
    {
      id: 2,
      title: "WorkIvo Job Portal Website",
      shortDescription: "A modern full-stack job portal for connecting job seekers and employers.",
      fullDescription: "A full-stack job portal website built with Next.js and React, allowing users to explore job opportunities and manage their job search experience. The application uses TypeScript for type safety, Tailwind CSS for responsive UI design, Drizzle ORM for database operations, and MySQL for data storage.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Drizzle ORM",
        "MySQL"
      ],
      github: "https://github.com/Arnabdas123456/Job-Portal-Website",
      status: "Beta",
      backdrop: viceOceanDrive,
      spanClass: "md:col-span-5 min-h-[24rem]"
    },
    {
      id: 3,
      title: "Journey Cusine",
      shortDescription: "MENR Stack Hotel Booking Application",
      fullDescription: "A comprehensive hotel booking application built with the MENR stack (MongoDB, Express.js, Node.js, React). It features user authentication, hotel search and filtering, booking management, and payment integration. The application is designed for scalability and performance, utilizing modern web development practices and deployed on AWS for reliability.",
      technologies: ["React", "JavaScript", "Node.js", "Express.js", "Mongo DB", "AWS"],
      github: "https://github.com/Arnabdas123456/JourneyCusine",
      demo: "https://journey-cusine.vercel.app/",
      status: "Production",
      backdrop: viceCausewayDusk,
      spanClass: "md:col-span-6 min-h-[24rem]"
    },
    {
      id: 4,
      title: "Stock Market Price Analysis",
      shortDescription: "A stock market analysis project for exploring and visualizing historical stock price data.",
      fullDescription: "A stock market price analysis project focused on analyzing historical stock data, identifying price trends, and visualizing market movements. The project applies data analysis and visualization techniques to help understand stock price behavior and market patterns.",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib"
      ],
      github: "https://github.com/Arnabdas123456/Stock-Market-Price-Analysis-",
      status: "Beta",
      backdrop: viceSkyline,
      spanClass: "md:col-span-6 min-h-[24rem]"
    },
    {
      id: 5,
      title: "Last of Us UI",
      shortDescription: "A cinematic and immersive UI website inspired by The Last of Us.",
      fullDescription: "A visually immersive frontend website inspired by The Last of Us, featuring a cinematic post-apocalyptic design, interactive user interface, responsive layouts, and smooth animations. The project focuses on creating an engaging visual experience using modern web technologies and interactive UI elements.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Three.js",
        "Framer Motion"
      ],
      github: "https://github.com/Arnabdas123456/Last-Of-Us-UI",
      demo: "https://last-of-us-nine.vercel.app/",
      status: "Production",
      backdrop: viceOceanDrive,
      spanClass: "md:col-span-5 min-h-[24rem]"
    },
    {
      id: 6,
      title: "NORDLYS",
      tagline: "Where the Northern Lights come alive.",
      shortDescription: "Where the Northern Lights come alive.",
      fullDescription: "A procedural Norwegian Aurora Borealis & Arctic winter experience — featuring a reusable React Three Fiber NPM package (nordlys-winter) and an interactive Next.js application inspired by Tromsø, Norway.",
      technologies: [
        "React 19",
        "Next.js 16",
        "Three.js",
        "React Three Fiber (R3F)",
        "Custom GLSL Shaders",
        "Tailwind CSS",
        "TypeScript"
      ],
      github: "https://github.com/Arnabdas123456/nordlys-winter",
      demo: "https://nordlys-winter.netlify.app/",
      npm: "https://www.npmjs.com/package/nordlys-winter?activeTab=readme",
      githubLabel: "CODE",
      npmLabel: "VIEW  PACKAGE",
      status: "Production",
      backdrop: viceMiamiSunset,
      spanClass: "md:col-span-7 min-h-[24rem]"
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Production': return 'text-vice-turquoise border-vice-turquoise/60 bg-dark-bg/70';
      case 'Development': return 'text-vice-orange border-vice-orange/60 bg-dark-bg/70';
      case 'Beta': return 'text-vice-pink border-vice-pink/60 bg-dark-bg/70';
      default: return 'text-white/80 border-white/25 bg-dark-bg/70';
    }
  };

  return (
    <section id="projects" className="py-28 px-5 sm:px-8 relative overflow-hidden bg-dark-bg">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-vice-turquoise/40 to-transparent" />
      <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] bg-[radial-gradient(circle,hsl(328_96%_62%/0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-[radial-gradient(circle,hsl(176_86%_50%/0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="w-20 h-1 mx-auto mb-5 rounded-full bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise" />
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider mb-4 vice-gradient-text">
            Projects
          </h2>
          <p className="text-white/75 font-sans text-base md:text-xl max-w-2xl mx-auto">
            A collection of projects showcasing modern web development and innovative solutions
          </p>
        </div>

        {/* Asymmetric Cinematic Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              style={{ animationDelay: `${index * 0.08}s` }}
              className={`relative rounded-3xl overflow-hidden border border-white/15 group cursor-pointer shadow-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-vice-pink/55 hover:shadow-neon flex flex-col justify-between p-7 ${project.spanClass}`}
            >
              {/* Background image & cinematic gradient overlay */}
              <img
                src={project.backdrop}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-dark-bg/35 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-br from-vice-purple/25 via-transparent to-vice-orange/20 opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Top bar: Status */}
              <div className="relative z-10 flex items-center justify-end">
                <span className={`text-[11px] font-sans font-semibold uppercase tracking-widest px-3 py-1 rounded-full border backdrop-blur-md ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>

              {/* Bottom content: Title, Description, Tech, Links */}
              <div className="relative z-10 mt-auto pt-12 space-y-4">
                <h3 className="text-3xl sm:text-4xl font-display tracking-wide uppercase text-white leading-[1.02] group-hover:text-vice-turquoise transition-colors duration-300 drop-shadow">
                  {project.title}
                </h3>

                <p className="text-white/85 font-sans text-sm leading-relaxed line-clamp-2">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-sans font-medium bg-black/45 backdrop-blur-md text-vice-turquoise rounded-full border border-white/15"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 text-xs font-sans text-white/75">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/15">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 hover:text-vice-pink transition-colors duration-200"
                  >
                    <Github size={15} />
                    <span>{project.githubLabel ?? "Code"}</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 hover:text-vice-turquoise transition-colors duration-200"
                    >
                      <ExternalLink size={15} />
                      <span>{project.demoLabel ?? "Demo"}</span>
                    </a>
                  )}
                  {project.npm && (
                    <a
                      href={project.npm}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 hover:text-vice-orange transition-colors duration-200"
                    >
                      <ExternalLink size={15} />
                      <span>{project.npmLabel ?? "Package"}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative vice-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Cinematic header banner */}
            <div className="relative h-44 sm:h-52 w-full overflow-hidden">
              <img
                src={selectedProject.backdrop}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-console via-dark-console/55 to-transparent" />
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 backdrop-blur-md text-white/85 hover:text-white hover:bg-black/75 border border-white/15 transition-colors duration-200"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                <h3 id="project-modal-title" className="text-3xl sm:text-4xl font-display tracking-wide uppercase text-white leading-none drop-shadow">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className={`text-xs font-sans font-semibold uppercase tracking-widest px-3 py-1 rounded-full border ${getStatusColor(selectedProject.status)}`}>
                  {selectedProject.status}
                </span>
                {selectedProject.tagline && (
                  <span className="text-sm font-medium text-vice-turquoise">
                    "{selectedProject.tagline}"
                  </span>
                )}
              </div>

              <p className="text-white/85 font-sans text-sm sm:text-base leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div>
                <h4 className="text-xl font-display tracking-wider uppercase text-vice-turquoise mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 text-xs font-sans font-medium bg-white/5 text-white rounded-full border border-white/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                <Button variant="neon" asChild>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                    <Github size={16} />
                    <span>{selectedProject.githubLabel ?? "View Code"}</span>
                  </a>
                </Button>
                {selectedProject.demo && (
                  <Button variant="electric" asChild>
                    <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} />
                      <span>{selectedProject.demoLabel ?? "Live Demo"}</span>
                    </a>
                  </Button>
                )}
                {selectedProject.npm && (
                  <Button variant="terminal" asChild>
                    <a href={selectedProject.npm} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} />
                      <span>{selectedProject.npmLabel ?? "NPM Package"}</span>
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;

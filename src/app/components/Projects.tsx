import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Project, OtherProject, ThemeProps } from "../types";

const projectsData: Project[] = [
  {
    title: "PaySkul",
    description: "Payskul's Official website",
    tech: ["TailwindCSS", "React"],
    image: "/images/pay.png",
    link: "https://use-hisense.vercel.app/",
  },
  {
    title: "Leanks Services",
    description: "Shipping & Logistics brand website",
    tech: ["Tailwind CSS", "JavaScript"],
    image: "/images/leanks.png",
    link: "https://leank-services.vercel.app/",
  },
  {
    title: "Trip Tix",
    description: "Bus Ticketing Web app, Clean UI",
    tech: ["React.js", "TailwindCSS"],
    image: "/images/triptix.png",
    link: "https://trip-tix.onrender.com/",
  },
];

const otherProjectsData: OtherProject[] = [
  { title: "My Portfolio", tech: ["React.js", "TailwindCSS"] },
  { title: "Word Processor", tech: ["Java", "Spring Boot"] },
  { title: "Trip Tix Logic", tech: ["SpringBoot", "MySQL"] },
];

export default function Projects({ isDarkMode }: ThemeProps) {
  return (
    <section id="projects" className="py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Projects
        </h2>

        {/* Main Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className={`backdrop-blur-lg rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 ${
                isDarkMode
                  ? "bg-white/5 border border-white/10"
                  : "bg-white/80 border border-amber-200 shadow-lg"
              }`}
            >
              <div
                className={`h-48 overflow-hidden relative ${
                  isDarkMode
                    ? "bg-gradient-to-br from-amber-700 to-blue-900"
                    : "bg-gradient-to-br from-amber-300 to-blue-400"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-80"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2"><a href={project.link} target="_blank">{project.title}</a></h3>
                <p
                  className={`mb-4 ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-sm ${
                        isDarkMode
                          ? "bg-amber-600/30"
                          : "bg-amber-200 text-amber-900"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div
          className={`backdrop-blur-lg rounded-xl p-8 ${
            isDarkMode
              ? "bg-white/5 border border-white/10"
              : "bg-white/80 border border-amber-200 shadow-lg"
          }`}
        >
          <h3 className="text-2xl font-bold mb-6">Other Projects</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {otherProjectsData.map((project, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg ${
                  isDarkMode ? "bg-white/5" : "bg-amber-50"
                }`}
              >
                <h4 className="font-semibold mb-2">{project.title}</h4>
                <div className="flex gap-2 flex-wrap">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-sm ${
                        isDarkMode ? "text-amber-400" : "text-amber-700"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://github.com/Niola-DC?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 transition ${
              isDarkMode
                ? "text-amber-400 hover:text-amber-300"
                : "text-amber-700 hover:text-amber-600"
            }`}
          >
            View all projects on Github <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

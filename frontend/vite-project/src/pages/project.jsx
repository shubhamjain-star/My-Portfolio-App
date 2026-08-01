import React from "react";
import ProjectCard from "../components/ProjectCard";
import content from "../data/content";

const Projects = () => {
  const { work } = content;
  const { projects } = work;

  return (
    <section
      id="projects"
      className="min-h-screen bg-zinc-700 text-white py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 w-full"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center min-h-16 sm:min-h-20 mb-6 sm:mb-8 text-center">
          <div className="flex gap-2 font-bold text-2xl sm:text-3xl lg:text-4xl pb-2 sm:pb-5">
            <h3 className="text-white">{work.title1}</h3>
            <h3 className="text-cyan-500">{work.title2}</h3>
          </div>
        </div>

        {/* Body Section (Grid Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-2 justify-items-center">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              githubLink={project.githubLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
import React from "react";
import ProjectCard from "../components/ProjectCard";
import content from "../data/content";


const Projects = () => {
  const { work } = content;
  const { projects } = work;
  return (
    <section
      id="projects"
      className="min-h-screen bg-zinc-700 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col items-center min-h-20">
            
            <div className="flex gap-2 font-bold text-3xl  pb-5">
              <h3 className='text-white '>{work.title1}</h3>
              <h3 className='text-cyan-500'>{work.title2}</h3>
            </div>

        </div>

         {/* Body section */}
        <div className="flex flex-wrap justify-center gap-8 mt-2">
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
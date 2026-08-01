import React from "react";

const ProjectCard = ({
  image,
  title,
  description,
  technologies,
  githubLink,
}) => {
  return (
    <div className="bg-zinc-800 rounded-2xl overflow-hidden shadow-lg shadow-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col max-w-sm w-full min-h-[480px] h-full">

      {/* Project Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-40 sm:h-44 lg:h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">

        <div>
          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold text-white">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-5 sm:leading-6 line-clamp-3">
            {description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-2.5 py-1 rounded-full bg-zinc-700 text-gray-200 text-[11px] sm:text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Button */}
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 sm:mt-5 block"
        >
          <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-semibold py-2.5 rounded-xl transition duration-300 cursor-pointer text-sm sm:text-base">
            View Code
          </button>
        </a>

      </div>
    </div>
  );
};

export default ProjectCard;
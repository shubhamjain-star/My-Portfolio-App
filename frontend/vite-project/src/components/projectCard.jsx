import React from "react";

const ProjectCard = ({
  image,
  title,
  description,
  technologies,
  githubLink,
}) => {
  return (
    /* Added 'max-w-sm w-full flex-none' to force layout boundaries and added shadow-cyan-500 */
    <div className="bg-zinc-800 rounded-2xl overflow-hidden shadow-lg shadow-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col max-w-sm w-full flex-none h-[520px]">

      {/* Project Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-44 object-cover"
      />

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow justify-between">

        <div>
          {/* Title */}
          <h3 className="text-xl font-bold text-white">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm mt-2 leading-6 line-clamp-3">
            {description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mt-4">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-full bg-zinc-700 text-gray-200 text-xs font-medium"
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
          className="mt-5 block"
        >
          <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-semibold py-2.5 rounded-xl transition duration-300 cursor-pointer">
            View Code
          </button>
        </a>

      </div>
    </div>
  );
};

export default ProjectCard;
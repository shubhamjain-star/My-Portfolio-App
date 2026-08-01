import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faReact } from "@fortawesome/free-brands-svg-icons";
import {
  faServer,
  faDatabase,
  faCode,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";

const iconMap = {
  react: faReact,
  server: faServer,
  database: faDatabase,
  code: faCode,
  tools: faScrewdriverWrench,
};

export default function SkillCard({ title, description, icon, technology }) {
  return (
    <div
      className="
        bg-zinc-800
        rounded-2xl
        p-4 sm:p-6
        transition-all
        duration-300
        ease-in-out
        hover:-translate-y-2
        hover:shadow-xl
        hover:shadow-cyan-500/30
        border border-zinc-700
        min-h-[14rem] sm:min-h-[16rem] h-full
        flex flex-col justify-between
        w-full
      "
    >
      <div>
        {/* Heading Div */}
        <div className="flex items-center gap-3 mb-3 sm:mb-4">
          <div className="shrink-0 flex items-center justify-center">
            {/* icon */}
            <FontAwesomeIcon
              icon={iconMap[icon]}
              className="text-cyan-600 text-xl sm:text-2xl"
            />
          </div>

          <div className="text-white font-bold text-lg sm:text-xl lg:text-2xl leading-snug">
            {/* Title */}
            <h2>{title}</h2>
          </div>
        </div>

        {/* description */}
        <div className="text-zinc-300 text-sm sm:text-base leading-relaxed">
          <p>{description}</p>
        </div>
      </div>

      {/* technologies */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-5 pt-2">
        {technology.map((tech, index) => (
          <span
            key={index}
            className="bg-zinc-700 text-white px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm border border-black/50"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
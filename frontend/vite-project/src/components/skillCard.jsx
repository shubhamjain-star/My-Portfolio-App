
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'

import {faReact} from "@fortawesome/free-brands-svg-icons";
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


export default function SkillCard({title, description, icon,technology}){
    return(
        <div
           className="
             bg-zinc-800
             rounded-2xl
             p-6
             transition-all
             duration-300
             ease-in-out
             hover:-translate-y-2
             hover:shadow-xl
             hover:shadow-cyan-500/30
             border-1 border-bg-zinc-700
             min-h-64
    "
        >
         
          {/* Heading Div */}
           <div className='flex gap-2'>

             <div>
             {/* icon */}
             <FontAwesomeIcon icon={iconMap[icon]} className='text-cyan-600 text-2xl' />
             </div>

             <div className='text-white font-bold text-2xl'>
                {/* Title */}
                <h2>{title}</h2>
             </div>

           </div>


          {/* description */}
           <div className='text-white text-1xl'><p>{description}</p></div>


           {/* technologies */}
           <div  className="flex flex-wrap gap-2 mt-5">
            
            {technology.map((tech, index) => (

                <span
                   key={index}
                   className="bg-zinc-700 text-white px-3 py-1 rounded-lg text-sm border-1 border-black"
                >
                {tech}
                </span>

            ))}

           </div>


        </div>
    )
}
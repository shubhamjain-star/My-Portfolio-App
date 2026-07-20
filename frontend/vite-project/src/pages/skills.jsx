import content from '../data/content'
import SkillCard from '../components/skillCard'


export default function Skills(){
  const skills=content.skills;
   return(
     <div >
         {/* Heading Div */}
        <div className="flex flex-col items-center min-h-24">
            
            <div className="flex gap-2 font-bold text-3xl pt-5 pb-5">
              <h3 className='text-white '>{skills.title1}</h3>
              <h3 className='text-cyan-500'>{skills.title2}</h3>
            </div>

            <p className='text-white text-lg'>{skills.title3}</p>

        </div>

         {/* skill cards div */}
        <div  className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 px-10 pb-3'>
       
      {skills.skills.map((skill) => (
          <SkillCard
            key={skill.id}
            title={skill.title}
            description={skill.dscrp}
            icon={skill.icon}
            technology={skill.technology}
          />
      ))} 


        </div>






     </div>
     
   )
}
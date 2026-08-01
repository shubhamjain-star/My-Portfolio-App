import content from '../data/content'
import SkillCard from '../components/skillCard'

export default function Skills() {
  const skills = content.skills;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-6 sm:py-10">
      {/* Heading Div */}
      <div className="flex flex-col items-center justify-center min-h-20 sm:min-h-24 text-center">
        <div className="flex gap-2 font-bold text-2xl sm:text-3xl lg:text-4xl pt-2 sm:pt-5 pb-2">
          <h3 className="text-white">{skills.title1}</h3>
          <h3 className="text-cyan-500">{skills.title2}</h3>
        </div>

        <p className="text-white text-sm sm:text-base lg:text-lg">
          {skills.title3}
        </p>
      </div>

      {/* Skill Cards Div */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-6 sm:mt-10 lg:mt-12 max-w-7xl mx-auto pb-6">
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
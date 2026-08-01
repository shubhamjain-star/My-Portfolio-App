import content from '../data/content'
import AboutCard from '../components/aboutCard'

export default function About() {
  const about = content.about;
  
  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-6 sm:py-10">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center min-h-16 sm:min-h-24 mb-6 sm:mb-8">
        <div className="flex gap-2 font-bold text-2xl sm:text-3xl lg:text-4xl">
          <h3 className="text-white">{about.title1}</h3>
          <h3 className="text-cyan-500">{about.title2}</h3>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-8 max-w-7xl mx-auto">
        {/* Left Side */}
        <div className="w-full lg:w-1/2 max-w-xl mx-auto lg:mx-0 rounded-2xl border border-cyan-500/30 bg-zinc-800 p-5 sm:p-6 sm:p-8 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] flex flex-col justify-center">
          <h2 className="text-white font-bold text-2xl sm:text-3xl mb-3 sm:mb-4">
            {about.leftHeading}
          </h2>

          <p className="text-zinc-300 text-base sm:text-lg leading-7 sm:leading-8 text-left sm:text-justify">
            {about.leftPara}
          </p>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {about.qualities.map((item) => (
            <AboutCard
              key={item.id}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
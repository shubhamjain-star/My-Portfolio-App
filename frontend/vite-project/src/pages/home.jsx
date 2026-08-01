import myphoto from '../assets/myphoto.jpg'
import content from '../data/content'

export default function Home() {
  const hero = content.home;

  return (
    <div className="flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 py-8 sm:py-16 max-w-7xl mx-auto min-h-[calc(100vh-6rem)]">
      {/* Content Div */}
      <div className="w-full lg:w-3/5 text-center lg:text-left mt-8 lg:mt-0">
        <div className="text-2xl sm:text-4xl lg:text-5xl font-bold">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-4">
            <p className="text-white">Hi, I'm</p>
            <p className="text-cyan-500">{hero.name}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-4 pt-4 sm:pt-8 lg:pt-10">
            <p className="text-white">{hero.title1}</p>
            <p className="text-cyan-500">{hero.title2}</p>
          </div>

          <div className="text-base sm:text-xl lg:text-2xl pt-4 sm:pt-6 text-white font-medium">
            <div className="flex flex-wrap justify-center lg:justify-start items-center">
              <p>{hero.dscrp1}</p>
              <p className="text-cyan-500 pl-1.5 sm:pl-2">{hero.dscrp2}</p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start items-center mt-1">
              <p>{hero.dscrp3}</p>
              <p className="text-cyan-500 pl-1.5 sm:pl-2">{hero.dscrp4}</p>
            </div>
          </div>

          {/* Resume button */}
          <div className="pt-6 sm:pt-8">
            <button className="text-sm sm:text-base font-semibold bg-cyan-600 text-white h-12 sm:h-14 w-32 sm:w-36 rounded-lg hover:bg-cyan-800 transition duration-300 disabled:opacity-50">
              View Resume
            </button>
          </div>
        </div>
      </div>

      {/* Photo Div */}
      <div className="w-full lg:w-2/5 flex justify-center items-center">
        <img
          src={myphoto}
          alt="profile photo"
          className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-cover rounded-2xl border-4 border-black shadow-xl"
        />
      </div>
    </div>
  )
}
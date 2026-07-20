import content from '../data/content'
import AboutCard from '../components/aboutCard'

export default function About(){
    const about = content.about;
    return(
        <div>
            {/* Heading */}
            <div className="flex flex-col items-center min-h-24">
            
            <div className="flex gap-2 font-bold text-3xl pt-5 pb-5">
              <h3 className='text-white '>{about.title1}</h3>
              <h3 className='text-cyan-500'>{about.title2}</h3>
            </div>

        </div>


           
           <div className='flex items-stretch gap-4 px-10'>
             
          {/* left side */}
             <div className="w-full max-w-md rounded-2xl border border-cyan-500/30
             bg-zinc-800 p-6 ml-10 mb-10
             transition-all duration-300 ease-in-out
             hover:-translate-y-2
             hover:border-cyan-400
             hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                <h2 className="text-white font-bold text-3xl mb-4">
                     {about.leftHeading}
                </h2>

                 <p className="text-zinc-300 text-lg leading-8 text-justify">
                     {about.leftPara}
                 </p>
           </div>
     
          {/* right side */}
           <div className='grid grid-cols-2 gap-2'>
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
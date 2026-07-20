

export default function AboutCard({title, description}){
   return(
    <div
     className="w-80 h-50 rounded-2xl border border-cyan-500/30
                 bg-zinc-800 p-6 ml-10 mb-10
                 transition-all duration-300 ease-in-out
                 hover:-translate-y-2
                 hover:border-cyan-400
                 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
    >
        <h3 className="text-2xl font-bold text-white mb-4">
        {title}
        </h3>

         <p className="text-zinc-300 leading-7">
        {description}
         </p>
      

    </div>
   )
}
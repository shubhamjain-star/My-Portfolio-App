export default function AboutCard({ title, description }) {
  return (
    <div
      className="w-full h-full min-h-[12rem] rounded-2xl border border-cyan-500/30
                 bg-zinc-800 p-4 sm:p-6 flex flex-col justify-start
                 transition-all duration-300 ease-in-out
                 hover:-translate-y-2
                 hover:border-cyan-400
                 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
    >
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-4">
        {title}
      </h3>

      <p className="text-zinc-300 text-sm sm:text-base leading-6 sm:leading-7">
        {description}
      </p>
    </div>
  )
}
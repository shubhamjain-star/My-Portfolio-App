export default function ExpCard({
  role,
  company,
  duration,
  description,
  isLast,
}) {
  return (
    <div className="relative flex gap-8">
      {/* Timeline */}
       <div className="flex flex-col items-center">
      {/* Circle */}
     <div className="w-5 h-5 rounded-full bg-cyan-500"></div>

      {/* Line */}
      {!isLast && (
       <div className="w-[5px] h-[180px] bg-cyan-500"></div>
      )}
</div>

      {/* Card */}
      <div className="flex-1 bg-zinc-800 rounded-2xl p-8 mb-10">
        <div className="flex justify-between items-start gap-5">
          <div>
            <h3 className="text-2xl font-bold text-white">
              {role}
            </h3>

            <p className="text-white mt-2">
              {company}
            </p>
          </div>

          <span className="bg-cyan-500 text-white px-5 py-2 rounded-full font-medium whitespace-nowrap">
            {duration}
          </span>
        </div>

        <p className="text-white mt-6 leading-8">
          {description}
        </p>
      </div>
    </div>
  );
}
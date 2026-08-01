export default function ExpCard({
  role,
  company,
  duration,
  description,
  isLast,
}) {
  return (
    <div className="relative flex gap-3 sm:gap-8 w-full">
      {/* Timeline */}
      <div className="flex flex-col items-center shrink-0 pt-1">
        {/* Circle */}
        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-cyan-500 shrink-0"></div>

        {/* Dynamic Line */}
        {!isLast && (
          <div className="w-[3px] sm:w-[5px] flex-1 bg-cyan-500 my-1"></div>
        )}
      </div>

      {/* Card */}
      <div className="flex-1 bg-zinc-800 rounded-2xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-10 w-full min-w-0">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-5">
          <div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white leading-snug">
              {role}
            </h3>

            <p className="text-zinc-300 sm:text-white text-sm sm:text-base mt-1 sm:mt-2">
              {company}
            </p>
          </div>

          <span className="self-start bg-cyan-500 text-white px-3 py-1 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
            {duration}
          </span>
        </div>

        <p className="text-zinc-200 sm:text-white text-sm sm:text-base mt-4 sm:mt-6 leading-6 sm:leading-8">
          {description}
        </p>
      </div>
    </div>
  );
}
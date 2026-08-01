import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ContactInfoCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 w-full">
      <div className="text-cyan-500 text-xl sm:text-2xl mt-1 shrink-0">
        <FontAwesomeIcon icon={icon} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-white text-lg sm:text-xl font-semibold">
          {title}
        </h3>

        <p className="text-gray-400 text-sm sm:text-base mt-1 sm:mt-2 break-words">
          {value}
        </p>
      </div>
    </div>
  );
}
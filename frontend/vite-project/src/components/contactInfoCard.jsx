import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ContactInfoCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-cyan-500 text-2xl mt-1">
        <FontAwesomeIcon icon={icon} />
      </div>

      <div>
        <h3 className="text-white text-xl font-semibold">
          {title}
        </h3>

        <p className="text-gray-400 mt-2">
          {value}
        </p>
      </div>
    </div>
  );
}
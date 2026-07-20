import content from "../data/content";
import ExpCard from "../components/ExpCard";

export default function Experience() {
  const exp = content.experience;

  return (
    <section className="py-12">
      {/* Heading */}
      <div className="flex flex-col items-center mb-12">
        <div className="flex gap-2 text-3xl font-bold">
          <h2 className="text-white">{exp.title1}</h2>
          <h2 className="text-cyan-500">{exp.title2}</h2>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-5xl mx-auto">
        {exp.items.map((item, index) => (
          <ExpCard
            key={index}
            role={item.role}
            company={item.company}
            duration={item.duration}
            description={item.description}
            isLast={index === exp.items.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
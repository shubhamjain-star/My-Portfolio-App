import content from "../data/content";
import ExpCard from "../components/ExpCard";

export default function Experience() {
  const exp = content.experience;

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 w-full">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center mb-6 sm:mb-12 text-center">
        <div className="flex gap-2 text-2xl sm:text-3xl lg:text-4xl font-bold">
          <h2 className="text-white">{exp.title1}</h2>
          <h2 className="text-cyan-500">{exp.title2}</h2>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-5xl mx-auto w-full">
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
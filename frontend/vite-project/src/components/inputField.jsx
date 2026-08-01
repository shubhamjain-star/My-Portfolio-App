export default function InputField({
  type = "text",
  name,
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg bg-zinc-800 text-white text-base sm:text-sm px-3.5 sm:px-4 py-2.5 sm:py-3 border border-zinc-700 focus:border-cyan-500 focus:outline-none transition-colors duration-200 placeholder:text-zinc-400"
    />
  );
}
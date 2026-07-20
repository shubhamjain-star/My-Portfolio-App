export default function TextAreaField({
  name,
  placeholder,
  rows = 7,
  value,
  onChange,
}) {
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      rows={rows}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg bg-zinc-800 text-white px-4 py-3 border border-zinc-700 focus:border-cyan-500 focus:outline-none resize-none"
    />
  );
}
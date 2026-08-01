export default function Footer() {
  return (
    <footer className="bg-zinc-800 py-6 sm:py-8 md:min-h-24 flex items-center justify-center px-4 sm:px-6">
      <p className="text-white text-xs sm:text-sm md:text-base text-center tracking-wide">
        &copy; {new Date().getFullYear()} Created By SHUBHAM JAIN. All Rights Reserved
      </p>
    </footer>
  )
}
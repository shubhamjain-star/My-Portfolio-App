import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const icons = [
    { id: 1, value: "Home", path: "/" },
    { id: 2, value: "About", path: "/about" },
    { id: 3, value: "Skills", path: "/skills" },
    { id: 4, value: "Projects", path: "/project" },
    { id: 5, value: "Experience", path: "/exp" },
    { id: 6, value: "Contact", path: "/contact" }
  ]

  return (
    <nav className="sticky top-0 z-50 bg-zinc-800 min-h-16 sm:min-h-20 md:min-h-24 flex flex-col justify-center px-4 sm:px-6 lg:px-12 transition-all duration-300">
      <div className="flex justify-between items-center w-full">
        {/* Left side of NavBar */}
        <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
          <span className="text-cyan-500 pr-1 sm:pr-2">Shubham</span>
          <span className="text-white">Jain</span>
        </div>

        {/* Hamburger Icon for Mobile (320px - 767px) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-white hover:text-cyan-500 focus:outline-none p-2"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            {isOpen ? (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
              />
            )}
          </svg>
        </button>

        {/* Desktop / Tablet Navigation (768px+) */}
        <div className="hidden md:flex items-center justify-center gap-4 lg:gap-6">
          {icons.map((i) => (
            <Link
              key={i.id}
              to={i.path}
              className="relative text-white text-base lg:text-lg cursor-pointer transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 hover:text-cyan-500 hover:after:w-full"
            >
              {i.value}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col pt-4 pb-2 w-full border-t border-zinc-700/50 mt-3">
          {icons.map((i) => (
            <Link
              key={i.id}
              to={i.path}
              onClick={() => setIsOpen(false)}
              className="text-white text-base py-2.5 px-2 hover:text-cyan-500 transition-colors duration-200 border-b border-zinc-700/30 last:border-none"
            >
              {i.value}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
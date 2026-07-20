import {Link} from 'react-router-dom'

export default function Navbar(){

     const icons = [
          { id: 1, value: "Home" , path:"/"},
          { id: 2, value: "About", path:"/about" },
          { id: 3, value: "Skills", path:"/skills"},
          { id: 4, value: "Projects",path:"/project" },
          { id: 5, value: "Experience",path:"/exp" },
          { id: 6, value: "Contact",path:"/contact" }
        ];


    return (
       <nav className="sticky top-0 z-50 bg-zinc-800 min-h-24 flex justify-between items-center px-6">
        
        {/* Left side of NavBar */}
        <div className="text-4xl font-bold ">

        <span className="text-cyan-500 p-2.5">Shubham</span>
         <span className="text-white">Jain</span>

        </div>

        {/* Right side of Navbar */}
      

        <div className="flex items-center justify-center gap-5">
            {icons.map((i)=>(
                <Link key={i.id} to={i.path}
                className="relative text-white text-lg cursor-pointer transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 hover:text-cyan-500 hover:after:w-full"
                >
                    {i.value}
                </Link>
            ))}
        </div>

       </nav>

    )
}
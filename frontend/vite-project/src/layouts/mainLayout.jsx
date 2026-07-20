import Navbar from "../components/navbar.jsx"
import Footer from "../components/footer.jsx"
import { Outlet } from "react-router-dom"

export default function MainLayout(){
   return(
    <>
       <div className="min-h-screen flex flex-col">
        <Navbar />

         <main className="flex-1 bg-zinc-700">
             <Outlet />
         </main>

         <Footer />
        </div>
    </>
   )
}
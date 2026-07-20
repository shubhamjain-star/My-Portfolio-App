import './App.css'
import {Routes,Route} from 'react-router-dom'
import MainLayout from './layouts/mainLayout'

import Home from './pages/home'
import About from './pages/about'
import Skills from './pages/skills'
import Project from './pages/project'
import Experience from './pages/experience'
import Contact from './pages/contact'

import { Toaster } from "react-hot-toast";
function App() {
  

  return (
    <>
       <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<MainLayout/>}>

          <Route index element={<Home/>}/>
          
          <Route path="/about" element={<About/>}/>
          <Route path="/skills" element={<Skills/>}/>
          <Route path="/project" element={<Project/>}/>
          <Route path="/exp" element={<Experience/>}/>
          <Route path="/contact" element={<Contact/>}/>

        </Route>
        
      </Routes>
    </>
  )
}

export default App

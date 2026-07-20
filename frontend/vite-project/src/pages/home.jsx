import  myphoto from '../assets/myphoto.jpg'
import content from '../data/content'


export default function Home(){
  const hero= content.home;
   return(
    <div className="flex">
        {/* Content Div */}
         <div> 

          <div  className="text-5xl font-bold pt-20 pl-15">
              
              <div className="flex gap-4">
                <p className="text-white"> Hi , I'm</p>
                <p className="text-cyan-500 ">{hero.name}</p>
              </div>


               <div className="flex gap-4 pt-10">
                <p className="text-white">{hero.title1}</p>
                <p className="text-cyan-500">{hero.title2}</p>
               </div>

               <div className="text-2xl pt-5 text-white font-medium ">

                   <div className="flex">
                    <p> {hero.dscrp1}</p>
                    <p className="text-cyan-500 pl-2">{hero.dscrp2}</p>
                   </div>

                   <div className="flex">
                     <p>{hero.dscrp3}</p>
                     <p className="text-cyan-500 pl-2">{hero.dscrp4}</p>
                   </div>
               </div>

               {/* Resume button */}
               <div>
                  <button className=' text-sm bg-cyan-600 text-white h-15 w-30 mt-5 py-3 rounded-lg hover:bg-cyan-800 transition disabled:opacity-50  '>
                    
                    View Resume</button>
               </div>
          </div>
         

         </div>

         {/*Photo Div  */}
         <div>
            <img src={myphoto} alt="profile photo" 
             className="
                 w-80 h-80 ml-30 mt-15 rounded-2xl border-4 border-black shadow-xl/90
                  "
           />


         </div>
    </div>
   )
}
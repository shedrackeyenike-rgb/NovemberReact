import React, { useState } from 'react';



function Netflixaccordian() {

     let [Hynea, sethynea] = useState(false)
     let [Jae, setjae] = useState(false)
     let [Sup, setsup] = useState(false)


  return (
    <div className='h-screen w-full bg-black flex items-center justify-center'>
        <div className='h-[650px] w-[70%] flex flex-col items-center justify-center'>
            <div className='h-fit w-full'>
                <div onClick={()=> {sethynea(!Hynea); setjae(false); setsup(false)}} className='h-[100px] w-full bg-gray-950 flex justify-between p-[10px] items-center'>
                    <h1 className='text-[45px] text-white font-bold'>What is Moviebox</h1>
                    <h1 className={`text-[70px] text-white font-extrabold transition-transform duration-700 ${Hynea ? " rotate-50" : ""}`}>+</h1>
                </div>
                <div className={`w-full bg-gray-950 text-[20px] text-white transition-all duration-700 overflow-hidden ${Hynea ? "h-[220px] opacity-100" : "h-0 opacity-0" }`}>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, officiis? Tempora nihil doloremque minus, consequatur quam maxime odit recusandae enim! Voluptatem odio veritatis consectetur numquam nulla aut, tempora maiores totam nihil saepe illum ducimus velit ipsam quibusdam explicabo itaque, assumenda unde praesentium mollitia? Neque, voluptatem numquam deserunt ad corporis fugit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda facere facilis voluptatem culpa suscipit impedit quos totam dolorum. Omnis, doloremque.</p>
                </div>
            </div>
            <div className='h-fit w-full'>
                <div  onClick={()=> { setjae(!Jae); sethynea(false); setsup(false)}} className='h-[100px] w-full bg-gray-950 justify-between flex p-[10px] items-center'>
                    <h1 className='text-[45px] text-white font-bold'>How much is Netflix subscription</h1>
                    <h1 className={`text-[70px] text-white font-extrabold transition-transform duration-700 ${Jae ? "rotate-50" : "" }`}>+</h1>
                </div>
                <div className={`w-full bg-gray-950 text-[20px] text-white transition-all duration-700 overflow-hidden ${Jae ? "h-[220px] opacity-100" : "h-0 opacity-0"}`}>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum suscipit aperiam enim optio totam itaque ratione quos officia exercitationem est id ea provident ab reprehenderit quod adipisci molestiae maiores, debitis inventore corporis rem cumque! Hic modi a, debitis distinctio harum ab dolore tempore, rem perferendis, ipsam veritatis doloribus aliquid unde possimus neque? Facere cumque libero natus, fugiat distinctio consectetur ea nobis porro rem velit culpa beatae vitae suscipit hic iusto.</p>
                </div>
            </div>
            <div className='h-fit w-full'>
                <div  onClick={()=> { setsup(!Sup); sethynea(false); setjae(false)}} className='h-[100px] w-full bg-gray-950 justify-between flex p-[10px] items-center'>
                    <h1 className='text-[45px] text-white font-bold'>Is Netflix available in my region</h1>
                    <h1 className={`text-[70px] text-white font-extrabold transition-transform duration-700 ${Sup ? "rotate-50" : "" }`}>+</h1>
                </div>
                <div className={`w-full bg-gray-950 text-[20px] text-white transition-all duration-700 overflow-hidden ${Sup ? "h-[220px] opacity-100" : "h-0 opacity-0"}`}>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum suscipit aperiam enim optio totam itaque ratione quos officia exercitationem est id ea provident ab reprehenderit quod adipisci molestiae maiores, debitis inventore corporis rem cumque! Hic modi a, debitis distinctio harum ab dolore tempore, rem perferendis, ipsam veritatis doloribus aliquid unde possimus neque? Facere cumque libero natus, fugiat distinctio consectetur ea nobis porro rem velit culpa beatae vitae suscipit hic iusto.</p>
                </div>
            </div>
        </div>  
    </div>
  )
}

export default Netflixaccordian
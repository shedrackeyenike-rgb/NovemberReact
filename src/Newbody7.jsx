import React, { useState } from 'react'
import { FaCaretDown } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";

function Newbody7() {

  let [Play, setplay] = useState(false)
  let [Come, setcome] = useState(false)
  let [Jigaw, setjigaw] = useState(false)

  return (
    <div className='h-[600px] w-full bg-[#ffffff] flex items-center justify-center'>
       <div className='h-[530px] w-full flex items-start justify-center gap-[30px] mt-[100px]'>
         <div className='h-[430px] w-[52%]'>
            <h1 className='text-[40px] font-bold w-[590px] leading-[45px] mb-[21px]'>HOW DO WE HELP COMPANIES TO TRANSFORM?</h1>
            <div className='h-fit w-[93%] flex items-center flex-col'>
              <div className='h-[50px] w-full flex justify-between items-center'>
                 <h1 className='text-[18px] font-bold'>01. What is off page seo link building? </h1>
                <button onClick={()=> {setplay(!Play); setcome(false); setjigaw(false)}} className='text-[32px]'><FaCaretDown /></button>
              </div>
              <div className={`w-full bg-gray-100 flex items-center justify-center transition-all duration-700 overflow-hidden ${Play ? "h-[100px] opacity-100" : "h-0 opacity-0"}`}>
                <h1 className='text-[17px] font-semibold'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum distinctio odio, temporibus illum dolorum iure aliquid excepturi ducimus cumque nam!</h1>
              </div>
            </div>
             <div className='h-fit w-[93%] flex items-center flex-col'>
              <div className='h-[50px] w-full flex justify-between items-center'>
                <h1 className='text-[18px] font-bold'>02. House Painting Essentials?</h1>
                <button onClick={()=> {setcome(!Come); setplay(false); setjigaw(false)}} className='text-[32px]'><FaCaretDown /></button>
            </div>
             <div className={`w-full bg-gray-100 flex items-center justify-center transition-all duration-700 overflow-hidden ${Come ? "h-[100px] opacity-100" : "h-0 opacity-0"}`}>
                <h1 className='text-[17px] font-semibold'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum distinctio odio, temporibus illum dolorum iure aliquid excepturi ducimus cumque nam!</h1>
              </div>
             </div>
            <div className='h-fit w-[93%] flex items-center flex-col'>
               <div className='h-[50px] w-full flex justify-between items-center'>
                <h1 className='text-[18px] font-bold'>03. Plan Ahead For Home Painting? </h1>
                <button onClick={()=> {setjigaw(!Jigaw); setcome(false); setplay(false)}} className='text-[32px]'><FaCaretDown /></button>
            </div>
             <div className={`w-full bg-gray-100 flex items-center justify-center transition-all duration-700 overflow-hidden ${Jigaw ? "h-[100px] opacity-100" : "h-0 opacity-0"}`}>
                <h1 className='text-[17px] font-semibold'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum distinctio odio, temporibus illum dolorum iure aliquid excepturi ducimus cumque nam!</h1>
              </div>
            </div>
        </div>
        <div className='w-[25%] h-[500px] flex flex-col items-center gap-[15px]'>
            <img src="india man smile.jpg" className='object-cover h-[319px] w-full' />
            <h1 className='text-[35px] font-bold'>Have a questions?</h1>
            <h1 className='text-[22px] font-bold flex gap-[5px] items-center'><IoCall className='text-[26px] text-amber-400' />+1  (234) 567 -8910</h1>
       </div>
       </div>
        
    </div>
  )
}

export default Newbody7
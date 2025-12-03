import React from 'react'
import { MdPhonelinkRing } from "react-icons/md";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { HiOutlineLightBulb } from "react-icons/hi";

function Newbody2() {
  return (
    <div className='h-fit w-full bg-[#f2f2f2]'>
        <div className='h-[230px] w-full flex justify-center items-center'>
            <div className='h-[230px] w-[55%] flex flex-col justify-center items-center'>
                <h2 className='text-[37px] font-bold'>SERVICES WE ARE OFFERING</h2>
                <h2 className='text-center text-[22px]'>We develop an individual integrated solution for your business and select a unique set of services for it, combining them with a single strategy and goal</h2>
            </div>
        </div>
        <div className='h-[810px] w-full bg-[#f2f2f2] flex items-start justify-center pt-2.5 gap-[82px]'>
            <div className='h-[400px] w-[39%]'>
                <img src="man.jpeg" className='h-[400px] w-full' />
            </div>
       
       <div className='h-[719px] w-[35%]  gap-[29px] flex flex-col'>
             <div className='h-[345px] w-full bg-[#ffffff] p-[5px]'>
               <div className='h-[130px] w-full  flex justify-end p-[9px]'>
                 <div className='h-[95px] w-[95px] rounded-[50%] bg-[#f1c50e] flex justify-center items-center text-white'><MdPhonelinkRing className='text-[50px]'/></div>
               </div>
               <h2 className='h-[50px] w-ful  font-bold text-[23px] p-[5px]'>Great Experiences</h2>
               <h1 className='h-[100px w-full text-[18px] p-[7px]'>Whatever the scale and nature of your projects, our specialists have the skills and experience necessary to successfully solve your problems.</h1>
               <h2 className='h-[50px] w-full flex items-center text-[14px] font-bold text-gray-500 hover:text-[#f1c50e] p-[5px]'>READ MORE<MdKeyboardDoubleArrowRight className='text-[20px]' /></h2>
            </div>

             <div className='h-[345px] w-full bg-white p-[5px]'>
               <div className='h-[130px] w-full  flex justify-end p-[9px]'>
                 <div className='h-[95px] w-[95px] rounded-[50%] bg-[#f1c50e] flex justify-center items-center text-white'><HiOutlineLightBulb className='text-[60px] stroke-[1.0]' /></div>
               </div>
               <h2 className='h-[50px] w-ful  font-bold text-[23px] p-[5px]'>Digital Marketing</h2>
               <h1 className='h-[100px w-full text-[18px] p-[7px]'>Whatever the scale and nature of your projects, our specialists have the skills and experience necessary to successfully solve your problems.</h1>
               <h2 className='h-[50px] w-full flex items-center text-[14px] font-bold text-gray-500 hover:text-[#f1c50e] p-[5px]'>READ MORE<MdKeyboardDoubleArrowRight className='text-[20px]' /></h2>
            </div>
       </div>
        </div>
    </div>
    
  )
}

export default Newbody2
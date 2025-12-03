import React from 'react'
import { HiOutlineLightBulb } from "react-icons/hi";
import { MakewerunText } from './prompt text';
import { IoIosStarOutline } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";


const Newbody5 = ({text1}) => {
  return (
    <div className='h-[610px] w-full bg-[#f2f2f2] flex justify-center items-center gap-[19px]'>
        <div className='h-[500px] w-[28%] bg-[#ffffff] rounded-[20px] flex items-center flex-col gap-[15px] p-[11px] pt-[18px] '>
            <div className='h-[63px] w-[63px] bg-[#292e33] rounded-[50%] flex justify-center items-center'><HiOutlineLightBulb className='text-[48px] text-white stroke-[0.9]' /></div>
            <h1 className='text-[22px] text-[#111111] font-semibold'>Membership</h1>
            <h1 className='text-[36px] text-[#111111]'><span className='font-bold text-[#111111]'>$  35</span>/monthly</h1>
            <h1 className='h-[170px] w-[300px] text-[17px] text-center text-[#b3b3b3] '>{MakewerunText}</h1>
            <button className='bg-none text-[#f1c50e] font-semibold h-[60px] w-[150px] border-2 border-[#f1c50e] rounded-[40px] hover:bg-gray-900 hover:border-gray-900 hover:text-white hover:font-semibold'>READ MORE</button>
        </div>
         <div className='h-[500px] w-[28%] bg-[#292e33] rounded-[20px] flex items-center flex-col gap-[15px] p-[11px] pt-[18px] '>
            <div className='h-[63px] w-[63px] bg-[#f1c50e] rounded-[50%] flex justify-center items-center'><IoIosStarOutline className='text-white stroke-[0.9] text-[47px]' /></div>
            <h1 className='text-[22px] font-semibold text-white'>Dedicated Desk</h1>
            <h1 className='text-[36px] text-white'><span className='font-bold'>$  65</span>/monthly</h1>
            <h1 className='h-[170px] w-[300px] text-[17px] text-center text-[#b3b3b3]'>{MakewerunText}</h1>
            <button className='bg-none font-semibold h-[60px] w-[150px] text-[#f1c50e] border-2 border-[#f1c50e] rounded-[40px] hover:border-[#292e33] hover:text-white hover:font-semibold'>READ MORE</button>
        </div>
         <div className='h-[500px] w-[28%] bg-[#ffffff] rounded-[20px] flex items-center flex-col gap-[15px] p-[11px] pt-[18px] '>
            <div className='h-[63px] w-[63px] bg-[#292e33] rounded-[50%] flex justify-center items-center'><IoSettingsOutline className='text-white stroke-[0.9] text-[45px]' /></div>
            <h1 className='text-[22px] font-semibold text-[#111111]'>Private Office</h1>
            <h1 className='text-[36px] text-[#111111]'><span className='font-bold text-[#111111]'>$  95</span>/monthly</h1>
            <h1 className='h-[170px] w-[300px] text-[17px] text-center text-[#b3b3b3]'>{MakewerunText}</h1>
            <button className='bg-none h-[60px] text-[#f1c50e] font-semibold w-[150px] border-2 border-[#f1c50e] rounded-[40px] hover:bg-gray-900 hover:border-gray-900 hover:text-white hover:font-semibold'>READ MORE</button>
        </div>
    </div>
  )
}

export default Newbody5
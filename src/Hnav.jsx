import React, { useState } from 'react'
import { TbWorld } from "react-icons/tb";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoReorderThreeOutline } from "react-icons/io5";
import { AiOutlineHeart } from "react-icons/ai";
import { RiReplay30Fill } from "react-icons/ri";
import { BiBriefcaseAlt } from "react-icons/bi";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { FaRegBuilding } from "react-icons/fa";

function Hnav() {

    let [hey, sethey] = useState(false)
  return (
    <div className='w-[74%] bg-red-500 h-[61px] flex items-center justify-between'>
        <div><img src="saint2.png" className='w-[110px]'/></div>
        <div className='flex gap-2 h-fit w-fit p-1.5'>
            <button className='flex h-[38px] w-[105px] rounded-md text-[16px] font-bold border-1 border-gray-400 items-center justify-center'><TbWorld  className='mr-[8px]'/>EN - R</button>
            <button className='flex h-[38px] w-[105px] rounded-md text-[16px] font-bold border-1 hover:border-black items-center justify-center hover:bg-black hover:text-gray-400 '><FaRegCircleUser className='mr-[8px]' />Sign in</button>
            <div className='relative group'>
                <button className='flex h-[38px] w-[105px] rounded-md text-[16px] font-bold border-1 border-gray-400 items-center justify-center mb-[4px]'><IoReorderThreeOutline className='mr-[8px] text-[25px]' />Menu</button>
                <div className='h-[315px] w-[270px] absolute bg-yellow-400 opacity-0 hover:opacity-100 rounded-md left-0 -translate-x-19 p-[10px] transition-opacity'> 
                    <h1 className='text-[16px] font-semibold'>Trips</h1>
                    <div className='flex w-full h-[43px] items-center gap-[15px] rounded-[13px]  hover:bg-gray-400'>
                        <h1 className='text-[23px]'><AiOutlineHeart /></h1>
                        <h1 className='text-[15px]'>Favorites</h1>
                    </div>
                    <div className='flex w-full h-[43px]  hover:bg-gray-400 items-center gap-[15px] rounded-[13px]'>
                        <h1 className='text-[23px]'><RiReplay30Fill /></h1>
                        <h1 className='text-[15px]'>Recently viewed</h1>
                    </div>
                    <div className='flex w-full h-[43px] items-center gap-[15px] hover:bg-gray-400 rounded-[13px]'>
                        <h1 className='text-[23px]'><BiBriefcaseAlt /></h1>
                        <h1 className='text-[15px]'>Bookings</h1>
                    </div>
                    <h1 className='text-[16px] font-semibold'>Support</h1>
                    <div className='flex w-full h-[43px]  items-center gap-[15px] rounded-[13px] hover:bg-gray-400'>
                        <h1 className='text-[23px]'><HiOutlineQuestionMarkCircle /></h1>
                        <h1 className='text-[15px]'>Help and support</h1>
                    </div>
                    <div className='flex w-full h-[43px] hover:bg-gray-400 items-center gap-[15px] rounded-[13px]'>
                        <h1 className='text-[23px]'><FaRegBuilding /></h1>
                        <h1 className='text-[15px]'>trivago and hoteliers</h1>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Hnav
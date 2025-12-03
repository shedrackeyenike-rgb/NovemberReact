import React, { useState } from 'react'
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineColorLens } from "react-icons/md";
import { FaRegImages } from "react-icons/fa";
import { MdPushPin } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { IoMdTrendingUp } from "react-icons/io";
import { FaFire } from "react-icons/fa";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { FaGem } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa6";
import { RxHamburgerMenu } from "react-icons/rx";


function Purplebox() {


    let [Please, setplease] = useState(false)
    let [York, setyork] = useState(false)

  return (
    <div className='h-screen w-full bg-purple-600 flex items-center p-1.5'>
        <div className={`h-[630px] bg-gray-700 rounded-md  ${Please ? "opacity-100 w-[50px]" : "opacity-100 w-[250px]"}`}>
            <div className={`h-[55px] flex transition-all duration-300 rounded-t-lg ${Please ? "rounded-t-lg bg-gray-700 w-[45.9px]" : "rounded-none bg-gray-700 w-[250px]"}`}>
                <section className={`text-[25px] font-bold flex items-center overflow-hidden transition-all duration-300 text-gray-200 ${Please == true ? "opacity-0 w-0 ml-0 pl-[-5px]" : "opacity-100 w-[81%] p-[5px]"} `}>SAINT</section>
                <button onClick={()=> setplease(!Please)} className='bg-gray-700 w-[49.5px] h-[55px] flex items-center justify-center rounded-t-lg transition-all duration-300 ${Please ? "w-[250px]" : "w-[30%] ml-[27px]"}'>{Please ? (<RxHamburgerMenu className='text-white hover:text-purple-600' />) :(<MdOutlineKeyboardArrowLeft className='text-[28px] text-white' />)} </button>
            </div>
            <div className='h-fit w-full flex'>
                <div className={`h-fit bg-gray-700  ${Please ? " w-[1990px]" : "rounded-none w-[20%]"}`}>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><MdOutlineColorLens  className='text-white text-[20px] hover:text-purple-600'/></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><FaRegImages  className='text-white text-[20px] hover:text-purple-600'/></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><MdPushPin  className='text-white text-[20px] hover:text-purple-600'/></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><CiHeart  className='text-white text-[20px] hover:text-purple-600'/></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><IoMdTrendingUp  className='text-white text-[20px] hover:text-purple-600'/></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><FaFire className='text-white text-[20px] hover:text-purple-600' /></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><FaWandMagicSparkles  className='text-white text-[20px] hover:text-purple-600'/></section>
                    <section className='h-[45px] flex items-center justify-center hover:bg-purple-600'><FaGem  className='text-white text-[20px] hover:text-purple-600'/></section>
                </div>
                <div className={`h-fit w-[80%] overflow-hidden transition-all duration-300 ${Please ? "opacity-0 w-0" : "opacity-100 w-[80%]"}`}>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Your Work</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Assets</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Pinned Items</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Folowing</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Trending</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Challenges</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Spark</section>
                    <section className='h-[45px] flex items-center bg-gray-700 text-[17px] font-bold text-gray-400 hover:bg-purple-600'>Codepen Pro</section>
                </div>
            </div>
             <div className='h-[150px] w-full rounded-t-2xl mt-[58px]'>
                <section className={`h-[44px] w-full flex  overflow-hidden transition-all duration-300 ${York ? "mt-0" : "mt-[168px]"}`}>
                    <section className={`h-[43px] bg-gray-700 flex items-center justify-center  overflow-hidden transition-all duration-300 ${Please ? "w-[49.5px]" : "w-[20%]"}`}><img src="adam.jpg" className='h-[30px] w-[30px] rounded-[50%]' /></section>
                    <section className={`h-[41px] bg-gray-700 flex flex-col leading-none text-[16px] text-gray-200 justify-center  overflow-hidden transition-all duration-300 ${Please ? "opacity-0 w-0" : "opacity-100 w-[60%]"}`}>Saint
                        <h1 className='text-[12px] text-gray-400'>Admin</h1>
                    </section>
                    <button  onClick={()=> setyork(!York)} className={`h-[43px] flex items-center justify-center  overflow-hidden transition-all duration-300 ${Please ? "opacity-0 w-0" : "opacity-100 w-[20%]"}`}><FaCaretDown className='text-white' /></button>
                </section>
                <div className={`h-[106px] bg-gray-700 text-[13px] text-gray-400 text-center flex items-center  overflow-hidden transition-all duration-300 ${York ? "opacity-100 w-full" : "opacity-0 w-0"}`}> ipsum dolor sit. ipsum dolor sit amet consectetur adipisicing elit. Corporis, aperiam consectetur suscipit ratione ut quisquam repellendus maiores deleniti!</div>
             </div>
        </div>
    </div>
  )
}

export default Purplebox